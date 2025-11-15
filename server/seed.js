const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Pet = require('./models/Pet');

dotenv.config();

// Sample pets data
const samplePets = [
  {
    name: "Max",
    species: "Dog",
    breed: "Golden Retriever",
    age: 3,
    gender: "Male",
    size: "Large",
    color: "Golden",
    description: "Max is a friendly and energetic Golden Retriever who loves to play fetch and swim. He's great with children and other pets. Max is fully vaccinated and house-trained. He would make a wonderful addition to any active family!",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Luna",
    species: "Cat",
    breed: "Siamese",
    age: 2,
    gender: "Female",
    size: "Small",
    color: "Cream and Brown",
    description: "Luna is a beautiful Siamese cat with striking blue eyes. She's affectionate, playful, and loves to cuddle. Luna is litter-trained and gets along well with other cats. She's looking for a loving home where she can be the center of attention.",
    image: "https://images.unsplash.com/photo-1573865526739-10c1dd7e9b7a?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Charlie",
    species: "Dog",
    breed: "Beagle",
    age: 5,
    gender: "Male",
    size: "Medium",
    color: "Tricolor",
    description: "Charlie is a sweet and gentle Beagle who enjoys long walks and snuggling on the couch. He's calm, well-behaved, and perfect for families or seniors. Charlie is housetrained and knows basic commands.",
    image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Bella",
    species: "Dog",
    breed: "Labrador Retriever",
    age: 4,
    gender: "Female",
    size: "Large",
    color: "Black",
    description: "Bella is a loving and loyal Labrador who adores people of all ages. She's energetic, playful, and would thrive in an active household. Bella is well-trained and knows several commands. She loves swimming and playing fetch!",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Whiskers",
    species: "Cat",
    breed: "Persian",
    age: 3,
    gender: "Male",
    size: "Medium",
    color: "White",
    description: "Whiskers is a fluffy Persian cat with a calm and gentle personality. He enjoys quiet environments and loves to be pampered. Whiskers is perfect for someone looking for a relaxed companion. He's litter-trained and up-to-date on vaccinations.",
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Rocky",
    species: "Dog",
    breed: "German Shepherd",
    age: 6,
    gender: "Male",
    size: "Large",
    color: "Black and Tan",
    description: "Rocky is a loyal and protective German Shepherd who makes an excellent guard dog and family companion. He's well-trained, obedient, and gets along great with children. Rocky needs an experienced owner who can provide structure and exercise.",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Mittens",
    species: "Cat",
    breed: "Maine Coon",
    age: 1,
    gender: "Female",
    size: "Large",
    color: "Gray Tabby",
    description: "Mittens is a playful and curious Maine Coon kitten who loves exploring and climbing. She has a sweet disposition and enjoys interactive toys. Mittens would do well in a home with other pets or as an only cat with plenty of attention.",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600",
    vaccinated: true,
    neutered: false,
    status: "Available"
  },
  {
    name: "Buddy",
    species: "Dog",
    breed: "Mixed Breed",
    age: 7,
    gender: "Male",
    size: "Medium",
    color: "Brown and White",
    description: "Buddy is a gentle senior dog looking for a quiet home to spend his golden years. He's calm, affectionate, and loves leisurely walks. Buddy is housetrained and gets along with everyone he meets. Perfect for seniors or anyone looking for a low-key companion.",
    image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  },
  {
    name: "Shadow",
    species: "Cat",
    breed: "British Shorthair",
    age: 4,
    gender: "Male",
    size: "Medium",
    color: "Gray",
    description: "Shadow is a dignified British Shorthair with a plush coat and round face. He's independent but affectionate, making him perfect for working professionals. Shadow is litter-trained and prefers a calm environment.",
    image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600",
    vaccinated: true,
    neutered: true,
    status: "Available"
  }
];

// Connect to MongoDB and seed data
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB Connected');
  
  // Clear existing pets
  await Pet.deleteMany({});
  console.log('Cleared existing pets');
  
  // Insert sample pets
  await Pet.insertMany(samplePets);
  console.log('Sample pets added successfully!');
  
  process.exit(0);
})
.catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
