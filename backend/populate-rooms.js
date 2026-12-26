import Room from './models/Room.js';
import Hotel from './models/Hotel.js';
import mongoose from 'mongoose';

// Import the dummy data structure from frontend
const roomsDummyData = [
    {
        "_id": "67f7647c197ac559e4089b96",
        "roomType": "Double Bed",
        "pricePerNight": 399,
        "amenities": ["Room Service", "Mountain View", "Pool Access"],
        "images": [
            "https://images.unsplash.com/photo-1611892440507-42a662ecd312?w=800",
            "https://images.unsplash.com/photo-1631049307264-da0ec9c70ee2?w=800", 
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
        ],
        "isAvailable": true
    },
    {
        "_id": "67f76452197ac559e4089b8e",
        "roomType": "Double Bed", 
        "pricePerNight": 299,
        "amenities": ["Room Service", "Mountain View", "Pool Access"],
        "images": [
            "https://images.unsplash.com/photo-1631049307264-da0ec9c70ee2?w=800",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            "https://images.unsplash.com/photo-1611892440507-42a662ecd312?w=800"
        ],
        "isAvailable": true
    },
    {
        "_id": "67f76406197ac559e4089b82",
        "roomType": "Double Bed",
        "pricePerNight": 249,
        "amenities": ["Free WiFi", "Free Breakfast", "Room Service"],
        "images": [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            "https://images.unsplash.com/photo-1611892440507-42a662ecd312?w=800",
            "https://images.unsplash.com/photo-1631049307264-da0ec9c70ee2?w=800"
        ],
        "isAvailable": true
    },
    {
        "_id": "67f763d8197ac559e4089b7a",
        "roomType": "Single Bed",
        "pricePerNight": 199,
        "amenities": ["Free WiFi", "Room Service", "Pool Access"],
        "images": [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            "https://images.unsplash.com/photo-1611892440507-42a662ecd312?w=800",
            "https://images.unsplash.com/photo-1631049307264-da0ec9c70ee2?w=800",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
        ],
        "isAvailable": true
    }
];

const hotelDummyData = {
    "_id": "67f89bc2197ac559e4089d01",
    "name": "Novotel Ahmedabad",
    "address": "Iscon Cross Roads, Sarkhej-Gandhinagar Hwy",
    "contact": "+91-79-40606060",
    "city": "Ahmedabad",
    "state": "Gujarat", 
    "country": "India",
    "description": "Luxury hotel in Ahmedabad with modern amenities",
    "facilities": ["WiFi", "Pool", "Gym", "Restaurant", "Parking"],
    "rating": 4.5,
    "images": ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"],
    "isVerified": true
};

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    console.log('🔄 Populating database with dummy data...');

    // First create the hotel if it doesn't exist
    let hotel = await Hotel.findById(hotelDummyData._id);
    if (!hotel) {
      hotel = await Hotel.create({
        ...hotelDummyData,
        owner: 'user_3AvH7ryccO4LwqFJvvCXowGXyqu' // Use our existing user
      });
      console.log('✅ Hotel created:', hotel.name);
    } else {
      console.log('✅ Hotel already exists:', hotel.name);
    }

    // Clear existing rooms
    await Room.deleteMany({});
    console.log('🗑️ Cleared existing rooms');

    // Create rooms with hotel reference
    const roomsToCreate = roomsDummyData.map(room => ({
      ...room,
      hotel: hotel._id
    }));

    const createdRooms = await Room.insertMany(roomsToCreate);
    console.log('✅ Created rooms:', createdRooms.length);
    
    createdRooms.forEach(room => {
      console.log(`  📍 ${room.roomType} - $${room.pricePerNight}/night`);
    });

    console.log('\n🎉 Database populated successfully!');
    console.log('You can now test bookings with these rooms.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database error:', err);
  process.exit(1);
});
