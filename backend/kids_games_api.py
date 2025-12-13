from flask import Flask, jsonify, request
from flask_cors import CORS
import random
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Sample game data
MATH_PROBLEMS = [
    {"id": 1, "problem": "5 + 3", "answer": 8, "difficulty": "easy"},
    {"id": 2, "problem": "10 - 4", "answer": 6, "difficulty": "easy"},
    {"id": 3, "problem": "7 × 2", "answer": 14, "difficulty": "medium"},
    {"id": 4, "problem": "20 ÷ 4", "answer": 5, "difficulty": "medium"},
    {"id": 5, "problem": "15 + 8", "answer": 23, "difficulty": "hard"},
    {"id": 6, "problem": "9 × 6", "answer": 54, "difficulty": "hard"}
]

MEMORY_CARDS = [
    {"id": 1, "symbol": "🍎", "name": "Apple"},
    {"id": 2, "symbol": "🍌", "name": "Banana"},
    {"id": 3, "symbol": "🍇", "name": "Grapes"},
    {"id": 4, "symbol": "🍓", "name": "Strawberry"},
    {"id": 5, "symbol": "🍊", "name": "Orange"},
    {"id": 6, "symbol": "🍋", "name": "Lemon"},
    {"id": 7, "symbol": "🍉", "name": "Watermelon"},
    {"id": 8, "symbol": "🍒", "name": "Cherry"}
]

PUZZLE_IMAGES = [
    {"id": 1, "name": "Animal Friends", "pieces": 12, "difficulty": "easy"},
    {"id": 2, "name": "Under the Sea", "pieces": 24, "difficulty": "medium"},
    {"id": 3, "name": "Space Adventure", "pieces": 48, "difficulty": "hard"},
    {"id": 4, "name": "Jungle Safari", "pieces": 36, "difficulty": "medium"}
]

WORD_QUESTIONS = [
    {"id": 1, "scrambled": "ELPPA", "answer": "APPLE", "hint": "A red fruit"},
    {"id": 2, "scrambled": "NABANA", "answer": "BANANA", "hint": "A yellow fruit"},
    {"id": 3, "scrambled": "EGARPE", "answer": "GRAPE", "hint": "A small purple fruit"},
    {"id": 4, "scrambled": "RERRYSTAWB", "answer": "STRAWBERRY", "hint": "A red fruit with seeds"}
]

LOGIC_MAZES = [
    {"id": 1, "name": "Simple Path", "size": "5x5", "difficulty": "easy"},
    {"id": 2, "name": "Twisty Turns", "size": "7x7", "difficulty": "medium"},
    {"id": 3, "name": "Complex Maze", "size": "10x10", "difficulty": "hard"}
]

QUIZ_QUESTIONS = [
    {"id": 1, "question": "How many days are in a week?", "options": ["5", "6", "7", "8"], "answer": "7"},
    {"id": 2, "question": "What color is the sky?", "options": ["Green", "Blue", "Red", "Yellow"], "answer": "Blue"},
    {"id": 3, "question": "How many legs does a spider have?", "options": ["6", "8", "10", "12"], "answer": "8"},
    {"id": 4, "question": "What is 5 + 7?", "options": ["10", "11", "12", "13"], "answer": "12"}
]

# Game progress storage (in a real app, this would be in a database)
user_progress = {}

@app.route('/api/games')
def get_games():
    """Get list of all available games"""
    games = [
        {
            "id": "math",
            "name": "Math Challenge",
            "description": "Solve fun math problems with colorful visuals",
            "icon": "fas fa-calculator",
            "difficulty": "Easy",
            "skills": ["Logic", "Math"],
            "estimated_time": "10 mins"
        },
        {
            "id": "memory",
            "name": "Memory Match",
            "description": "Flip cards to find matching pairs",
            "icon": "fas fa-memory",
            "difficulty": "Medium",
            "skills": ["Memory", "Concentration"],
            "estimated_time": "15 mins"
        },
        {
            "id": "puzzle",
            "name": "Jigsaw Puzzle",
            "description": "Complete puzzles with beautiful images",
            "icon": "fas fa-puzzle-piece",
            "difficulty": "Hard",
            "skills": ["Spatial", "Patience"],
            "estimated_time": "20 mins"
        },
        {
            "id": "word",
            "name": "Word Scramble",
            "description": "Unscramble letters to form words",
            "icon": "fas fa-spell-check",
            "difficulty": "Easy",
            "skills": ["Vocabulary", "Spelling"],
            "estimated_time": "12 mins"
        },
        {
            "id": "logic",
            "name": "Logic Maze",
            "description": "Navigate through mazes using logic",
            "icon": "fas fa-chess-board",
            "difficulty": "Medium",
            "skills": ["Problem Solving", "Logic"],
            "estimated_time": "18 mins"
        },
        {
            "id": "quiz",
            "name": "General Quiz",
            "description": "Test your knowledge with fun questions",
            "icon": "fas fa-question-circle",
            "difficulty": "Hard",
            "skills": ["Knowledge", "Memory"],
            "estimated_time": "25 mins"
        }
    ]
    return jsonify(games)

@app.route('/api/games/math/problem')
def get_math_problem():
    """Get a random math problem"""
    difficulty = request.args.get('difficulty', 'easy')
    problems = [p for p in MATH_PROBLEMS if p['difficulty'] == difficulty]
    
    if not problems:
        problems = MATH_PROBLEMS
    
    problem = random.choice(problems)
    return jsonify({
        "id": problem['id'],
        "problem": problem['problem'],
        "difficulty": problem['difficulty']
    })

@app.route('/api/games/math/check', methods=['POST'])
def check_math_answer():
    """Check if the math answer is correct"""
    data = request.json
    problem_id = data.get('problem_id')
    user_answer = data.get('answer')
    
    problem = next((p for p in MATH_PROBLEMS if p['id'] == problem_id), None)
    
    if not problem:
        return jsonify({"error": "Problem not found"}), 404
    
    correct = problem['answer'] == user_answer
    return jsonify({
        "correct": correct,
        "correct_answer": problem['answer'],
        "message": "Correct! Great job!" if correct else f"Oops! The correct answer is {problem['answer']}. Try again!"
    })

@app.route('/api/games/memory/cards')
def get_memory_cards():
    """Get memory game cards"""
    difficulty = request.args.get('difficulty', 'easy')
    count = int(request.args.get('count', 4))
    
    # For easy difficulty, use fewer cards
    if difficulty == 'easy':
        count = min(count, 4)
    elif difficulty == 'medium':
        count = min(count, 6)
    else:  # hard
        count = min(count, 8)
    
    # Select random cards
    selected_cards = random.sample(MEMORY_CARDS, count)
    # Create pairs
    cards = selected_cards + selected_cards
    # Shuffle
    random.shuffle(cards)
    
    return jsonify({
        "cards": [{"id": card['id'], "symbol": card['symbol'], "name": card['name']} for card in cards],
        "difficulty": difficulty,
        "pairs": count
    })

@app.route('/api/games/puzzle/list')
def get_puzzles():
    """Get list of available puzzles"""
    return jsonify(PUZZLE_IMAGES)

@app.route('/api/games/puzzle/<int:puzzle_id>')
def get_puzzle(puzzle_id):
    """Get specific puzzle details"""
    puzzle = next((p for p in PUZZLE_IMAGES if p['id'] == puzzle_id), None)
    
    if not puzzle:
        return jsonify({"error": "Puzzle not found"}), 404
    
    return jsonify(puzzle)

@app.route('/api/games/word/question')
def get_word_question():
    """Get a random word scramble question"""
    question = random.choice(WORD_QUESTIONS)
    return jsonify({
        "id": question['id'],
        "scrambled": question['scrambled'],
        "hint": question['hint']
    })

@app.route('/api/games/word/check', methods=['POST'])
def check_word_answer():
    """Check if the word answer is correct"""
    data = request.json
    question_id = data.get('question_id')
    user_answer = data.get('answer', '').upper()
    
    question = next((q for q in WORD_QUESTIONS if q['id'] == question_id), None)
    
    if not question:
        return jsonify({"error": "Question not found"}), 404
    
    correct = question['answer'] == user_answer
    return jsonify({
        "correct": correct,
        "correct_answer": question['answer'],
        "message": "Correct! Great job!" if correct else f"Oops! The correct answer is {question['answer']}. Try again!"
    })

@app.route('/api/games/logic/mazes')
def get_mazes():
    """Get list of available mazes"""
    return jsonify(LOGIC_MAZES)

@app.route('/api/games/logic/maze/<int:maze_id>')
def get_maze(maze_id):
    """Get specific maze details"""
    maze = next((m for m in LOGIC_MAZES if m['id'] == maze_id), None)
    
    if not maze:
        return jsonify({"error": "Maze not found"}), 404
    
    return jsonify(maze)

@app.route('/api/games/quiz/question')
def get_quiz_question():
    """Get a random quiz question"""
    question = random.choice(QUIZ_QUESTIONS)
    return jsonify({
        "id": question['id'],
        "question": question['question'],
        "options": question['options']
    })

@app.route('/api/games/quiz/check', methods=['POST'])
def check_quiz_answer():
    """Check if the quiz answer is correct"""
    data = request.json
    question_id = data.get('question_id')
    user_answer = data.get('answer')
    
    question = next((q for q in QUIZ_QUESTIONS if q['id'] == question_id), None)
    
    if not question:
        return jsonify({"error": "Question not found"}), 404
    
    correct = question['answer'] == user_answer
    return jsonify({
        "correct": correct,
        "correct_answer": question['answer'],
        "message": "Correct! Great job!" if correct else f"Oops! The correct answer is {question['answer']}. Try again!"
    })

@app.route('/api/games/progress/<user_id>/<game_id>', methods=['GET', 'POST'])
def game_progress(user_id, game_id):
    """Get or update user game progress"""
    if request.method == 'GET':
        progress = user_progress.get(f"{user_id}_{game_id}", {
            "games_played": 0,
            "games_won": 0,
            "best_score": 0,
            "last_played": None
        })
        return jsonify(progress)
    
    elif request.method == 'POST':
        data = request.json
        key = f"{user_id}_{game_id}"
        
        if key not in user_progress:
            user_progress[key] = {
                "games_played": 0,
                "games_won": 0,
                "best_score": 0,
                "last_played": None
            }
        
        # Update progress
        if 'games_played' in data:
            user_progress[key]['games_played'] += data['games_played']
        if 'games_won' in data:
            user_progress[key]['games_won'] += data['games_won']
        if 'score' in data:
            user_progress[key]['best_score'] = max(user_progress[key]['best_score'], data['score'])
        if 'last_played' in data:
            user_progress[key]['last_played'] = data['last_played']
        
        return jsonify(user_progress[key])

@app.route('/api/games/leaderboard/<game_id>')
def get_leaderboard(game_id):
    """Get leaderboard for a specific game"""
    # In a real app, this would query a database
    # For now, we'll return sample data
    leaderboard = [
        {"user": "Alice", "score": 95, "rank": 1},
        {"user": "Bob", "score": 87, "rank": 2},
        {"user": "Charlie", "score": 78, "rank": 3},
        {"user": "Diana", "score": 72, "rank": 4},
        {"user": "Eve", "score": 65, "rank": 5}
    ]
    return jsonify(leaderboard)

if __name__ == '__main__':
    app.run(debug=True, port=5001)