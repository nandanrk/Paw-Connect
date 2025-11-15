# Paw Connect - Pet Adoption System

A full-stack web application that connects pet shelters with potential adopters, making the pet adoption process easier and more efficient.

**Developer**: Nandan R K

## Features

- **User Authentication**: Secure registration and login system
- **Pet Listings**: Browse available pets for adoption with detailed information
- **Pet Details**: View comprehensive information about each pet
- **Adoption Requests**: Submit and track adoption requests
- **Dashboard**: Manage your adoption requests and pet listings
- **Add Pets**: Shelters can add new pets for adoption
- **Contact System**: Get in touch with shelters
- **Blog**: Read articles about pet care and adoption

## Tech Stack

### Frontend
- React.js
- React Router
- CSS3
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

## Project Structure

```
Paw Connect/
├── client/              # React frontend
│   ├── public/
│   └── src/
│       ├── components/  # Reusable components (Navbar)
│       ├── pages/       # Page components
│       └── utils/       # API utilities
├── server/              # Express backend
│   ├── middleware/      # Authentication middleware
│   ├── models/          # Mongoose models
│   └── routes/          # API routes
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd "Paw Connect"
```

2. Install dependencies for both client and server:
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. Create a `.env` file in the server directory with the following variables:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

4. Seed the database (optional):
```bash
cd server
node seed.js
```

## Running the Application

### Development Mode

1. Start the backend server:
```bash
cd server
npm start
```

2. In a new terminal, start the frontend:
```bash
cd client
npm start
```

The application will open at `http://localhost:3000` and the API will run on `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Pets
- `GET /api/pets` - Get all pets
- `GET /api/pets/:id` - Get single pet
- `POST /api/pets` - Add new pet (authenticated)
- `PUT /api/pets/:id` - Update pet (authenticated)
- `DELETE /api/pets/:id` - Delete pet (authenticated)

### Adoptions
- `GET /api/adoptions` - Get all adoption requests (authenticated)
- `POST /api/adoptions` - Create adoption request (authenticated)
- `PUT /api/adoptions/:id` - Update adoption status (authenticated)

### Contact
- `POST /api/contact` - Submit contact form

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Developer

**Nandan R K**

## Contact

For any inquiries or support, please use the contact form in the application or reach out to the developer.
