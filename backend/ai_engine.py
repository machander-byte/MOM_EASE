"""
Python AI Engine for MomEase - Smart Kids & Home Management Portal
This module provides AI-powered features for parenting assistance, content generation, and family management.
"""

import json
import random
from datetime import datetime
from typing import Dict, List, Optional

class MomEaseAIEngine:
    """AI Engine for MomEase application"""
    
    def __init__(self):
        """Initialize the AI engine with sample data"""
        self.poem_themes = [
            "animals", "nature", "friendship", "family", "adventure", 
            "seasons", "colors", "numbers", "shapes", "vehicles"
        ]
        
        self.story_themes = [
            "bravery", "kindness", "honesty", "curiosity", "perseverance",
            "friendship", "family", "magic", "exploration", "learning"
        ]
        
        self.parenting_tips = {
            "toddlers": [
                "Establish consistent routines for meals, naps, and bedtime",
                "Use positive reinforcement to encourage good behavior",
                "Childproof your home to create a safe exploration environment",
                "Read to your toddler daily to boost language development",
                "Encourage independence with age-appropriate choices"
            ],
            "preschoolers": [
                "Encourage imaginative play to develop creativity",
                "Teach emotional vocabulary to help express feelings",
                "Set clear, consistent boundaries with natural consequences",
                "Involve children in simple household tasks to build responsibility",
                "Limit screen time and encourage active play"
            ],
            "school_age": [
                "Create a dedicated homework space free from distractions",
                "Encourage problem-solving rather than immediately providing answers",
                "Maintain open communication about school experiences",
                "Balance structured activities with free play time",
                "Model healthy coping strategies for stress and frustration"
            ]
        }
        
        self.nutrition_advice = {
            "toddlers": [
                "Offer small, frequent meals every 2-3 hours",
                "Include iron-rich foods like lean meats and leafy greens",
                "Limit juice to 4-6 ounces per day",
                "Introduce new foods multiple times without pressure",
                "Ensure adequate fat intake for brain development"
            ],
            "preschoolers": [
                "Focus on variety rather than finishing everything on the plate",
                "Make healthy snacks easily accessible",
                "Involve children in meal planning and preparation",
                "Establish regular family meal times",
                "Be a role model for healthy eating habits"
            ],
            "school_age": [
                "Pack balanced lunches with protein, whole grains, and fruits/vegetables",
                "Teach children to recognize hunger and fullness cues",
                "Keep healthy options available for after-school snacking",
                "Discuss the importance of nutrition for energy and growth",
                "Limit availability of highly processed foods"
            ]
        }
        
        # Morning routine suggestions
        self.morning_routines = {
            "toddlers": [
                "Wake up naturally or with gentle music",
                "Use a visual timer for getting dressed",
                "Brush teeth with a fun toothbrush",
                "Eat breakfast together as a family",
                "Pack backpack/bag with favorite items"
            ],
            "preschoolers": [
                "Set up a morning routine chart with pictures",
                "Allow choice in clothes (within limits)",
                "Include a healthy breakfast with protein",
                "Practice brushing teeth for 2 minutes",
                "Read one book before leaving for school"
            ],
            "school_age": [
                "Wake up 30 minutes before needed",
                "Lay out clothes the night before",
                "Make bed as part of morning routine",
                "Eat a nutritious breakfast with whole grains",
                "Review homework and pack backpack"
            ]
        }
        
        # Study time suggestions
        self.study_routines = {
            "toddlers": [
                "Read together for 10-15 minutes daily",
                "Sing alphabet and number songs",
                "Use educational apps for 15 minutes",
                "Practice coloring and drawing",
                "Sort objects by color, size, or shape"
            ],
            "preschoolers": [
                "Set a timer for 20-30 minutes of focused learning",
                "Practice writing name and simple words",
                "Count objects around the house",
                "Learn about colors, shapes, and patterns",
                "Listen to educational podcasts or audiobooks"
            ],
            "school_age": [
                "Designate a quiet, organized study space",
                "Break homework into 25-minute focused blocks",
                "Use a planner to track assignments",
                "Review material before starting homework",
                "Take 5-minute breaks between subjects"
            ]
        }
        
        # Sleep schedule suggestions
        self.sleep_routines = {
            "toddlers": [
                "Start bedtime routine 30 minutes before sleep time",
                "Take a warm bath to relax",
                "Read 2-3 bedtime stories",
                "Dim lights 15 minutes before bed",
                "Use a nightlight if needed for comfort"
            ],
            "preschoolers": [
                "Begin wind-down routine 45 minutes before bed",
                "Put on pajamas and brush teeth",
                "Read one longer story together",
                "Practice deep breathing or gentle stretching",
                "Keep bedroom cool, dark, and quiet"
            ],
            "school_age": [
                "Start bedtime routine 1 hour before sleep time",
                "Limit screen time 1 hour before bed",
                "Take a shower or bath to relax",
                "Read independently or with parent",
                "Keep consistent bedtime and wake-up time"
            ]
        }
    
    def generate_poem(self, child_name: str, age: int, theme: str = None, language: str = "English") -> Dict:
        """
        Generate a personalized poem for a child
        
        Args:
            child_name (str): Name of the child
            age (int): Age of the child
            theme (str, optional): Theme of the poem
            language (str): Language for the poem
            
        Returns:
            Dict: Generated poem with metadata
        """
        if not theme:
            theme = random.choice(self.poem_themes)
        
        # Adjust complexity based on age
        if age <= 3:
            lines = 4
            complexity = "simple"
        elif age <= 6:
            lines = 6
            complexity = "moderate"
        else:
            lines = 8
            complexity = "complex"
        
        poem_lines = []
        
        # Generate poem based on theme
        if theme == "animals":
            animals = ["cat", "dog", "bird", "fish", "rabbit"]
            chosen_animal = random.choice(animals)
            
            poem_lines = [
                f"There once was a {chosen_animal} named {child_name}",
                f"Who loved to play in the sun so bright",
                f"It would hop and jump with pure delight",
                f"From morning until night"
            ]
            
            if lines >= 6:
                poem_lines.extend([
                    f"The {chosen_animal} was kind to all",
                    f"Big and small, both short and tall"
                ])
                
            if lines >= 8:
                poem_lines.extend([
                    f"And every day it would say with glee",
                    f"\"Friendship is the best thing to be!\""
                ])
                
        elif theme == "nature":
            elements = ["tree", "flower", "river", "mountain", "cloud"]
            chosen_element = random.choice(elements)
            
            poem_lines = [
                f"Little {child_name} went for a walk one day",
                f"To see what nature had to show",
                f"A beautiful {chosen_element} along the way",
                f"Made {child_name}'s heart glow"
            ]
            
            if lines >= 6:
                poem_lines.extend([
                    f"The wind would whisper secrets soft",
                    f"As {child_name} explored aloft"
                ])
                
            if lines >= 8:
                poem_lines.extend([
                    f"With wonder in their sparkling eyes",
                    f"They discovered nature's sweet surprise"
                ])
        
        else:
            # Generic poem structure
            poem_lines = [
                f"{child_name} is wonderful, so bright and true",
                f"With a heart so kind and a smile so new",
                f"Every day brings something fun to do",
                f"Especially when the theme is {theme}"
            ]
            
            if lines >= 6:
                poem_lines.extend([
                    f"Learning and growing, laughing and playing",
                    f"Each moment with {child_name} is worth displaying"
                ])
                
            if lines >= 8:
                poem_lines.extend([
                    f"In a world full of wonder, magic, and light",
                    f"{child_name} makes everything feel just right"
                ])
        
        return {
            "title": f"A Special Poem for {child_name}",
            "content": "\n".join(poem_lines),
            "theme": theme,
            "age_group": self._get_age_group(age),
            "complexity": complexity,
            "language": language,
            "generated_at": datetime.now().isoformat()
        }
    
    def generate_story(self, child_name: str, age: int, theme: str = None, language: str = "English") -> Dict:
        """
        Generate a personalized story for a child
        
        Args:
            child_name (str): Name of the child
            age (int): Age of the child
            theme (str, optional): Theme of the story
            language (str): Language for the story
            
        Returns:
            Dict: Generated story with metadata
        """
        if not theme:
            theme = random.choice(self.story_themes)
        
        # Adjust complexity based on age
        if age <= 3:
            paragraphs = 2
            complexity = "simple"
        elif age <= 6:
            paragraphs = 3
            complexity = "moderate"
        else:
            paragraphs = 4
            complexity = "complex"
        
        # Story introduction
        story_parts = [
            f"Once upon a time, there lived a curious child named {child_name}. "
            f"At {age} years old, {child_name} loved to explore and discover new things. "
            f"One sunny morning, something extraordinary happened that would lead to an adventure about {theme}."
        ]
        
        # Story development
        if paragraphs >= 2:
            story_parts.append(
                f"As {child_name} was playing in the garden, they noticed a tiny door beneath the big oak tree. "
                f"With excitement and a little bit of nervousness, {child_name} decided to open it. "
                f"To their amazement, a friendly fairy named Sparkle emerged!"
            )
        
        if paragraphs >= 3:
            story_parts.append(
                f"Sparkle explained that she needed help with a special mission related to {theme}. "
                f"She had lost her magical {theme} crystal, which kept the kingdom joyful and bright. "
                f"{child_name} bravely agreed to help, knowing that kindness and determination would guide them."
            )
        
        if paragraphs >= 4:
            story_parts.append(
                f"After searching high and low, {child_name} discovered the crystal hidden in a flower blossom. "
                f"With the crystal restored, Sparkle's kingdom glowed with happiness once more. "
                f"As a thank you, Sparkle granted {child_name} a special gift - the ability to find magic in everyday moments. "
                f"And from that day forward, {child_name} saw the world with even more wonder and joy."
            )
        
        # Story conclusion
        story_parts.append(
            f"The adventure taught {child_name} that {theme} is a treasure worth embracing, "
            f"and that even the smallest person can make the biggest difference. "
            f"And they all lived happily ever after."
        )
        
        return {
            "title": f"The Great Adventure of {child_name}",
            "content": "\n\n".join(story_parts),
            "theme": theme,
            "age_group": self._get_age_group(age),
            "complexity": complexity,
            "language": language,
            "generated_at": datetime.now().isoformat()
        }
    
    def get_parenting_tip(self, child_age: int, category: str = "general") -> Dict:
        """
        Provide parenting advice based on child's age
        
        Args:
            child_age (int): Age of the child
            category (str): Category of advice (general, nutrition, sleep, etc.)
            
        Returns:
            Dict: Parenting tip with explanation
        """
        age_group = self._get_age_group(child_age)
        
        if category == "nutrition":
            tips = self.nutrition_advice.get(age_group, [])
        elif category == "morning":
            tips = self.morning_routines.get(age_group, [])
        elif category == "study":
            tips = self.study_routines.get(age_group, [])
        elif category == "sleep":
            tips = self.sleep_routines.get(age_group, [])
        else:
            tips = self.parenting_tips.get(age_group, [])
        
        if not tips:
            return {
                "tip": "Every child is unique. Trust your parental instincts.",
                "category": category,
                "age_group": age_group,
                "explanation": "While general guidelines exist, your intuition about your child's needs is invaluable."
            }
        
        selected_tip = random.choice(tips)
        
        return {
            "tip": selected_tip,
            "category": category,
            "age_group": age_group,
            "explanation": f"This advice is tailored for {age_group} children and addresses common {category} concerns."
        }
    
    def get_growth_insights(self, child_age: int, measurements: Dict) -> Dict:
        """
        Analyze child's growth data and provide insights
        
        Args:
            child_age (int): Age of the child in months
            measurements (Dict): Height, weight, and other measurements
            
        Returns:
            Dict: Growth insights and recommendations
        """
        # This would typically connect to growth charts and medical databases
        # For demo purposes, we'll provide general insights
        
        insights = []
        
        if child_age < 12:
            insights.append("Rapid brain development continues - engage in talking, reading, and singing")
        
        if child_age < 24:
            insights.append("Toddler growth spurts are common - expect changes in appetite and sleep")
        
        if child_age >= 24:
            insights.append("Preschool years show steady growth - focus on establishing healthy habits")
        
        # Add measurement-based insights if provided
        if "height" in measurements:
            insights.append("Height tracking helps monitor growth patterns over time")
        
        if "weight" in measurements:
            insights.append("Weight should be tracked alongside height for healthy development")
        
        return {
            "insights": insights,
            "age_months": child_age,
            "measurements": measurements,
            "recommendation": "Regular check-ups with pediatrician ensure healthy development",
            "analyzed_at": datetime.now().isoformat()
        }
    
    def _get_age_group(self, age: int) -> str:
        """Categorize age into groups"""
        if age <= 3:
            return "toddlers"
        elif age <= 6:
            return "preschoolers"
        elif age <= 12:
            return "school_age"
        else:
            return "teens"
    
    def process_voice_command(self, command: str, child_name: str = None) -> Dict:
        """
        Process voice commands and provide appropriate responses
        
        Args:
            command (str): Voice command from user
            child_name (str, optional): Name of child if relevant
            
        Returns:
            Dict: Response to the voice command
        """
        command = command.lower()
        
        responses = {
            "hello": f"Hello! How can I help you today?",
            "help": "I can help generate poems and stories, provide parenting tips, and offer family management advice.",
            "poem": f"I can create a special poem for {child_name or 'your child'}. What theme would you like?",
            "story": f"I can tell an exciting story for {child_name or 'your child'}. What kind of adventure?",
            "tip": "Here's a parenting tip: Establish consistent routines for better behavior and sleep.",
            "goodbye": "Goodbye! Remember, you're doing a great job as a parent."
        }
        
        # Find matching response
        for key, response in responses.items():
            if key in command:
                return {
                    "response": response,
                    "command_type": key,
                    "processed_at": datetime.now().isoformat()
                }
        
        # Default response
        return {
            "response": "I'm here to help with parenting advice, creative content, and family management. Try asking for a poem, story, or tip!",
            "command_type": "unknown",
            "processed_at": datetime.now().isoformat()
        }

def main():
    """Demo function to test the AI engine"""
    ai = MomEaseAIEngine()
    
    print("=== MomEase AI Engine Demo ===\n")
    
    # Generate a poem
    print("1. Generating a poem:")
    poem = ai.generate_poem("Emma", 5, "animals")
    print(f"Title: {poem['title']}")
    print(f"Content:\n{poem['content']}\n")
    
    # Generate a story
    print("2. Generating a story:")
    story = ai.generate_story("Liam", 7, "bravery")
    print(f"Title: {story['title']}")
    print(f"Content:\n{story['content']}\n")
    
    # Get parenting tip
    print("3. Getting a parenting tip:")
    tip = ai.get_parenting_tip(4, "general")
    print(f"Tip: {tip['tip']}")
    print(f"Explanation: {tip['explanation']}\n")
    
    # Process voice command
    print("4. Processing voice command:")
    response = ai.process_voice_command("Tell me a story about friendship", "Sophie")
    print(f"Response: {response['response']}")

if __name__ == "__main__":
    main()