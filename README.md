## Tech Blog:

A CMS-style blog platform where developers can publish articles, share thoughts, and comment on posts.

## Live Demo :


## Technologies :
- Node.js / Express.js
- MySQL / Sequelize ORM
- Handlebars.js
- express-session (authentication)
- bcrypt (password hashing)

## Features :
- User signup/login with session management
- Create, edit, delete your own blog posts
- Comment on any post
- Responsive UI

## Installation :

```bash
git clone https://github.com/jthapa1987/mvc-tech-blog.git
cd mvc-tech-blog
npm install

## Create a .env file:

DB_NAME=tech_blog_db
DB_USER=root
DB_PASSWORD=your_password
SESSION_SECRET=your_secret

## Run schema:

mysql -u root -p < db/schema.sql

## Start server:

npm start

Visit http://localhost:3001

## Usage:

  -  Browse posts on homepage

  -  Login/signup to create posts and comments

   - Manage your posts from the Dashboard

## Questions:
GitHub: https://github.com/jthapa1987
