import random
import urllib.request
import urllib.parse
import json
import re
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import crud, models, schemas
from app.database import get_db
from app.routers.auth import get_current_user

# Router for deck-linked AI operations
router = APIRouter(prefix="/api/decks", tags=["AI Generation"])

# Router for standalone public AI operations (POST /generate)
standalone_router = APIRouter(tags=["AI Generation"])

# Detailed templates for specific topics to simulate high-quality AI output
TOPIC_TEMPLATES = {
    "javascript": [
        {"front": "What is a Closure in JavaScript?", "back": "A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment).", "difficulty": "medium"},
        {"front": "What is the difference between '==' and '==='?", "back": "'==' compares value after performing type coercion. '===' compares both value and type without coercion (strict equality).", "difficulty": "easy"},
        {"front": "Explain Promise.all()", "back": "Promise.all() takes an iterable of promises and returns a single Promise that resolves when all of the input promises have resolved successfully.", "difficulty": "hard"},
        {"front": "What are JavaScript primitives?", "back": "String, Number, BigInt, Boolean, Undefined, Null, and Symbol.", "difficulty": "easy"},
        {"front": "What is the event loop?", "back": "The mechanism that allows JavaScript to perform non-blocking I/O operations by offloading tasks to the system kernel whenever possible.", "difficulty": "hard"},
        {"front": "What is Hoisting?", "back": "JavaScript's default behavior of moving declarations to the top of the current scope before code execution.", "difficulty": "medium"},
        {"front": "What does the 'this' keyword refer to?", "back": "It refers to the object that is executing the current function or context.", "difficulty": "hard"}
    ],
    "python": [
        {"front": "What is a Generator in Python?", "back": "A generator is a function that returns an iterator using the 'yield' keyword, producing values on-the-fly to save memory.", "difficulty": "hard"},
        {"front": "What is the difference between a List and a Tuple?", "back": "Lists are mutable (can be changed), while Tuples are immutable (cannot be changed once created).", "difficulty": "easy"},
        {"front": "What is PEP 8?", "back": "Python's official style guide for writing clean, readable, and consistent code.", "difficulty": "easy"},
        {"front": "Explain list comprehensions", "back": "A concise and elegant way to create lists based on existing lists or iterables. Example: [x**2 for x in range(5)]", "difficulty": "medium"},
        {"front": "What is a decorator?", "back": "A design pattern that allows modifying or extending the behavior of a function or class without permanently modifying it.", "difficulty": "hard"}
    ],
    "react": [
        {"front": "What is the Virtual DOM in React?", "back": "A lightweight, in-memory representation of the real DOM. React syncs it with the real DOM using a reconciliation process.", "difficulty": "medium"},
        {"front": "What is the purpose of useEffect?", "back": "A React Hook that lets you perform side effects (data fetching, subscriptions, DOM updates) in functional components.", "difficulty": "medium"},
        {"front": "What is the difference between Props and State?", "back": "Props are external parameters passed into a component (immutable), whereas State is internal, private data managed within the component (mutable).", "difficulty": "easy"},
        {"front": "Why do we need the 'key' prop in React lists?", "back": "Keys help React identify which items have changed, been added, or been removed, making reconciliation much faster.", "difficulty": "medium"}
    ],
    "html": [
        {"front": "What does HTML stand for?", "back": "HTML stands for HyperText Markup Language. It is the standard markup language used to create web pages.", "difficulty": "easy"},
        {"front": "What is the difference between block-level and inline elements?", "back": "Block elements (like <div>) start on a new line and take up full width. Inline elements (like <span>) do not start on a new line and only take up as much width as necessary.", "difficulty": "hard"},
        {"front": "How do you create a hyperlink in HTML?", "back": "Use the <a> (anchor) tag with the href attribute. Example: <a href='https://google.com'>Visit Google</a>.", "difficulty": "medium"},
        {"front": "What is the purpose of the alt attribute on an <img> tag?", "back": "It provides alternative text for screen readers or when the image fails to load. Example: <img src='logo.png' alt='Company Logo'>.", "difficulty": "easy"},
        {"front": "What is the purpose of the <form> element in HTML?", "back": "The <form> element is used to collect user inputs, such as text fields or checkboxes, and send them to a server.", "difficulty": "medium"},
        {"front": "Explain the difference between <ul> and <ol> tags.", "back": "<ul> creates an unordered bulleted list, whereas <ol> creates an ordered numbered list.", "difficulty": "medium"}
    ]
}

# Generic templates that dynamically adapt to any user prompt
GENERIC_TEMPLATES = [
    {"front": "Explain the core concept of {prompt}?", "back": "The foundational principle of {prompt} focuses on structured understanding, execution workflow, and logical consistency within the domain.", "difficulty": "easy"},
    {"front": "What is the primary benefit of using {prompt}?", "back": "It improves overall efficiency, guarantees structured outputs, and simplifies execution pathways in modern setups.", "difficulty": "easy"},
    {"front": "Identify a common pitfall when working with {prompt}.", "back": "Assuming standard configurations apply without understanding the underlying environmental dynamics, resource usage, or scale restrictions.", "difficulty": "medium"},
    {"front": "How does {prompt} scale effectively?", "back": "Through modular architecture, caching mechanisms, horizontal replication, and stateless resource configurations.", "difficulty": "hard"},
    {"front": "Provide a practical use case for {prompt}.", "back": "Deploying it as a core component in client-server architectures, automated script flows, and state management layers.", "difficulty": "medium"}
]


@standalone_router.post("/generate", response_model=List[schemas.FlashcardBase], status_code=status.HTTP_200_OK)
def generate_standalone(req: schemas.StandaloneAIGenerateRequest):
    """Generate 5–10 flashcards on a given topic (mock AI, purely in-memory, no database write)."""
    topic_lower = req.topic.strip().lower()
    
    # Try to find a specific match, or fall back to dynamic generation
    cards_pool = []
    for key in TOPIC_TEMPLATES:
        if key in topic_lower:
            cards_pool = TOPIC_TEMPLATES[key]
            break
            
    generated_cards = []
    if cards_pool:
        # Pull cards from specific topic pool
        selected_templates = random.sample(cards_pool, min(len(cards_pool), req.count))
        for t in selected_templates:
            generated_cards.append({"front": t["front"], "back": t["back"], "difficulty": t.get("difficulty", "medium")})
            
    # Fill remaining count with dynamic generic cards (wrapping gracefully if req.count > len(GENERIC_TEMPLATES))
    needed = req.count - len(generated_cards)
    if needed > 0:
        shuffled_generic = list(GENERIC_TEMPLATES)
        random.shuffle(shuffled_generic)
        for i in range(needed):
            template = shuffled_generic[i % len(shuffled_generic)]
            generated_cards.append({
                "front": template["front"].replace("{prompt}", req.topic),
                "back": template["back"].replace("{prompt}", req.topic),
                "difficulty": template.get("difficulty", "medium")
            })
            
    return generated_cards


def parse_llm_json(response_str):
    response_str = response_str.strip()
    
    # Remove markdown code blocks if present
    if "```" in response_str:
        match = re.search(r"```(?:json)?\s*(.*?)\s*```", response_str, re.DOTALL)
        if match:
            response_str = match.group(1).strip()
            
    # Try parsing directly as JSON
    try:
        data = json.loads(response_str)
        if isinstance(data, list):
            cleaned = []
            for item in data:
                if isinstance(item, dict) and "front" in item and "back" in item:
                    diff = str(item.get("difficulty", "medium")).strip().lower()
                    if diff not in ["easy", "medium", "hard"]:
                        diff = "medium"
                    cleaned.append({
                        "front": str(item["front"]).strip(),
                        "back": str(item["back"]).strip(),
                        "difficulty": diff
                    })
            return cleaned
        elif isinstance(data, dict):
            if "front" in data and "back" in data:
                diff = str(data.get("difficulty", "medium")).strip().lower()
                if diff not in ["easy", "medium", "hard"]:
                    diff = "medium"
                return [{
                    "front": str(data["front"]).strip(),
                    "back": str(data["back"]).strip(),
                    "difficulty": diff
                }]
    except Exception:
        pass
        
    # Regex fallback if JSON parsing fails
    cards = []
    card_regex = r'"front"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,\s*"back"\s*:\s*"((?:[^"\\]|\\.)*)"'
    matches = re.findall(card_regex, response_str, re.IGNORECASE)
    for m in matches:
        cards.append({
            "front": m[0].replace('\\"', '"').replace('\\\\', '\\').strip(),
            "back": m[1].replace('\\"', '"').replace('\\\\', '\\').strip(),
            "difficulty": "medium"
        })
        
    if cards:
        return cards
        
    card_regex_single = r"'front'\s*:\s*'((?:[^'\\]|\\.)*)'\s*,\s*'back'\s*:\s*'((?:[^'\\]|\\.)*)'"
    matches_single = re.findall(card_regex_single, response_str, re.IGNORECASE)
    for m in matches_single:
        cards.append({
            "front": m[0].replace("\\'", "'").replace('\\\\', '\\').strip(),
            "back": m[1].replace("\\'", "'").replace('\\\\', '\\').strip(),
            "difficulty": "medium"
        })
        
    return cards


@router.post("/{deck_id}/generate-ai", response_model=List[schemas.FlashcardResponse], status_code=status.HTTP_201_CREATED)
def generate_ai_cards(
    deck_id: int,
    req: schemas.AICardGenerationRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Generate flashcards on a topic using mock AI, inserting them directly into a database deck."""
    db_deck = crud.get_deck_by_id(db, deck_id=deck_id)
    if not db_deck:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Deck not found"
        )
    if db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to add cards to this deck"
        )
        
    prompt_lower = req.prompt.strip().lower()
    
    # Retrieve all existing card fronts for the current user across ALL decks to ensure absolute uniqueness
    existing_fronts = {
        card.front.strip().lower() 
        for card in db.query(models.Flashcard)
        .join(models.Deck)
        .filter(models.Deck.user_id == current_user.id)
        .all()
    }
    
    # Specific templates pool for the local fallback
    specific_pool = []
    for key in TOPIC_TEMPLATES:
        if key in prompt_lower:
            specific_pool = list(TOPIC_TEMPLATES[key])
            random.shuffle(specific_pool)
            break
            
    generated_cards = []
    online_success = False
    
    # Format target level description
    level_map = {
        "school_kid": "a School Kid (simple explanations, engaging and clear definitions)",
        "undergraduate": "an Undergraduate student (academically rigorous, including precise details and key examples)",
        "professional": "a Working Professional (focused on real-world practical applications, advanced concepts, and scenarios)"
    }
    level_desc = level_map.get(req.level, "an Undergraduate student")
    
    # 1. Try real-time generation via Pollinations AI
    try:
        system_instruction = (
            f"You are a professional educational curriculum designer. "
            f"Create exactly {req.count} unique study flashcards on the topic '{req.prompt}'.\n"
            f"Context / Deck description: '{req.description or 'None provided'}'.\n"
            f"Target student audience: {level_desc}.\n\n"
            "STRICT GENERATION RULES:\n"
            f"1. Subject Relevance: Keep all card content strictly related to the topic '{req.prompt}'. "
            "Do NOT include system design, backend architectures, or unrelated technical concepts.\n"
            "2. Clarity: Questions must be simple, direct, and meaningful. Answers must be short, clear, and easy to understand. Avoid jargon and overly complex or confusing wording.\n"
            f"3. Level Control: Content must be suitable for {level_desc}. Generate syllabus-relevant content. Avoid long, boring answers. Include practical examples where possible.\n"
            "4. Practical Learning: Include real, concise code or syntax examples where possible (e.g. standard HTML tags/attributes). Focus on concepts students actually study.\n"
            f"5. Uniqueness: Avoid repeating similar questions or answers. Each card must cover a completely different, unique concept within the topic '{req.prompt}'. "
            f"Do NOT generate questions that are too similar to these existing ones: {list(existing_fronts)}.\n"
            "6. Answer Quality: No vague, generic, or filler sentences. Every answer must be highly specific, meaningful, and accurate.\n"
            "7. Difficulty Level Assignment Guidelines:\n"
            "   - 'easy' cards -> basic definitions and core terms.\n"
            "   - 'medium' cards -> brief explanations with a simple, practical example.\n"
            "   - 'hard' cards -> comparison between two concepts or a deeper applied logic concept.\n"
            "Ensure a balanced distribution among easy, medium, and hard difficulty levels.\n\n"
            "Return the output ONLY as a valid JSON list of objects, where each object has exactly "
            "'front' (the question/concept), 'back' (the explanation/answer), and 'difficulty' (either 'easy', 'medium', or 'hard') fields.\n"
            "Do not write any other text, intro, markdown wrapper except the standard json block, or explanation. "
            "Output valid raw JSON only."
        )
        
        encoded_prompt = urllib.parse.quote(system_instruction)
        req_url = f"https://text.pollinations.ai/{encoded_prompt}?json=true"
        
        urllib_req = urllib.request.Request(
            req_url, 
            headers={"User-Agent": "Mozilla/5.0"}
        )
        
        # 5 second timeout for responsiveness
        with urllib.request.urlopen(urllib_req, timeout=6) as response:
            resp_data = response.read().decode("utf-8")
            parsed_cards = parse_llm_json(resp_data)
            
            # Filter duplicates and validate
            newly_generated_fronts = set()
            for pc in parsed_cards:
                front_cand = pc["front"]
                if front_cand.strip().lower() not in existing_fronts and front_cand.strip().lower() not in newly_generated_fronts:
                    generated_cards.append(pc)
                    newly_generated_fronts.add(front_cand.strip().lower())
                    
            if len(generated_cards) >= req.count:
                # Truncate if we generated too many
                generated_cards = generated_cards[:req.count]
                online_success = True
    except Exception:
        # Catch and gracefully fall back to local generator
        pass
        
    # 2. Local Fallback Generator (if offline, timed out, or incomplete)
    if not online_success:
        needed = req.count - len(generated_cards)
        newly_generated_fronts = {c["front"].strip().lower() for c in generated_cards}
        
        # Local specific templates
        for item in specific_pool:
            if len(generated_cards) >= req.count:
                break
            front_cand = item["front"]
            if front_cand.strip().lower() not in existing_fronts and front_cand.strip().lower() not in newly_generated_fronts:
                generated_cards.append({"front": front_cand, "back": item["back"], "difficulty": item.get("difficulty", "medium")})
                newly_generated_fronts.add(front_cand.strip().lower())
                
        # Local generic templates
        if len(generated_cards) < req.count:
            generic_pool = list(GENERIC_TEMPLATES)
            random.shuffle(generic_pool)
            for temp in generic_pool:
                if len(generated_cards) >= req.count:
                    break
                front_cand = temp["front"].replace("{prompt}", req.prompt)
                back_cand = temp["back"].replace("{prompt}", req.prompt)
                if front_cand.strip().lower() not in existing_fronts and front_cand.strip().lower() not in newly_generated_fronts:
                    generated_cards.append({"front": front_cand, "back": back_cand, "difficulty": temp.get("difficulty", "medium")})
                    newly_generated_fronts.add(front_cand.strip().lower())
                    
        # Local variations fallback
        iteration = 2
        while len(generated_cards) < req.count:
            candidates = []
            for item in specific_pool:
                candidates.append({
                    "front": f"{item['front'].rstrip('?')} (Part {iteration})?",
                    "back": f"{item['back']} [Further elaboration - Part {iteration}]",
                    "difficulty": item.get("difficulty", "medium")
                })
            for temp in GENERIC_TEMPLATES:
                candidates.append({
                    "front": f"{temp['front'].replace('{prompt}', req.prompt).rstrip('?')} (Part {iteration})?",
                    "back": f"{temp['back'].replace('{prompt}', req.prompt)} [Further elaboration - Part {iteration}]",
                    "difficulty": temp.get("difficulty", "medium")
                })
                
            random.shuffle(candidates)
            for cand in candidates:
                if len(generated_cards) >= req.count:
                    break
                front_cand = cand["front"]
                if front_cand.strip().lower() not in existing_fronts and front_cand.strip().lower() not in newly_generated_fronts:
                    generated_cards.append(cand)
                    newly_generated_fronts.add(front_cand.strip().lower())
                    
            iteration += 1
            if iteration > 100:
                import uuid
                uid = str(uuid.uuid4())[:8]
                generated_cards.append({
                    "front": f"Explain unique aspect of {req.prompt} (Ref: {uid})?",
                    "back": f"Unique dynamic study card for {req.prompt}.",
                    "difficulty": "medium"
                })
                newly_generated_fronts.add(generated_cards[-1]["front"].strip().lower())
                
    # Save the generated flashcards directly to the database
    results = []
    for gc in generated_cards:
        card_create = schemas.FlashcardCreate(front=gc["front"], back=gc["back"], difficulty=gc.get("difficulty", "medium"))
        db_card = crud.create_deck_card(db=db, card=card_create, deck_id=deck_id)
        results.append(db_card)
        
    return results
