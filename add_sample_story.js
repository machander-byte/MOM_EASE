// Script to add a sample story to MomEase portal
(function() {
    // Sample story data
    const sampleStory = {
        id: Date.now(),
        title: "The Brave Little Elephant",
        content: "Once upon a time, in the heart of a lush green jungle, there lived a little elephant named Ellie. Unlike the other elephants who were big and strong, Ellie was still small and sometimes felt left out.\n\nOne sunny morning, the jungle animals heard a distress call. A family of monkeys was trapped on a cliff after a landslide blocked their path home. The adult elephants tried to help, but they were too big to navigate the narrow rocky passage.\n\nWithout hesitation, brave little Ellie stepped forward. \"I'm small enough to fit through the passage,\" she trumpeted confidently. The grown-ups were worried, but they had no choice.\n\nEllie carefully made her way through the tight space, her small size proving to be an advantage. On the other side, she found the frightened monkeys and gently guided them back through the passage to safety.\n\nWhen Ellie returned with the monkey family, everyone cheered. They realized that being different wasn't a weakness—it was Ellie's superpower. From that day on, Ellie was known as the jungle's bravest little hero, and all the animals celebrated their unique qualities.\n\nThe moral of the story is: Every creature has special talents, and being different can be your greatest strength.",
        theme: "Bravery",
        age: "preschoolers",
        language: "English",
        childName: "Emma",
        createdAt: new Date().toISOString()
    };

    // Get existing stories from localStorage or initialize empty array
    let stories = JSON.parse(localStorage.getItem('stories')) || [];
    
    // Add the sample story to the beginning of the array
    stories.unshift(sampleStory);
    
    // Save back to localStorage
    localStorage.setItem('stories', JSON.stringify(stories));
    
    // Also add to favorites
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites.push({ id: sampleStory.id, type: 'story' });
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    console.log('Sample story added successfully!');
    console.log('Title:', sampleStory.title);
    console.log('Theme:', sampleStory.theme);
})();