npx -y create-vite@latest frontend --template react

mkdir backend; 
cd backend; 
npm init -y;
npm install express mysql2 cors dotenv; 
npm install -D nodemon



cd frontend; 
npm install; 
npm install -D tailwindcss postcss autoprefixer react-router-dom;
npx -y tailwindcss init -p

npm install -D @tailwindcss/vite

cd backend; 
npm install
mkdir config; 
mkdir controllers; 
mkdir routes
