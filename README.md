# Downtown Donuts

## Project Overview

Downtown Donuts is a full-stack website that fulfills the goal 
of acting as a prototype for a family-owned donut and coffee 
shop. I wanted to create a modern, professional website that 
still feels comfortable and cozy. The website should feel like 
a local hole-in-the-wall shop.

## Features

- Homepage introducing the business
- Full menu with descriptions and prices
- About Us page
- Customer comments system
- Database storage for customer comments
- Automatic comment timestamps
- Comment pagination
- Server-side input validation
- Responsive design for mobile devices
- Online ordering links
- Keyboard accessibility

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Pug
- MariaDB
- MySQL2

## Setup Instructions

### 1. Clone the Repository

Clone this repository to your local machine or open it using
GitHub Codespaces.

### 2. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

### 3. Install and Configure MariaDB

Run the provided database installation script:

```bash
bash setup_scripts/install_db.sh
```

During installation, MariaDB will ask several security
configuration questions. Use the following responses:

| Prompt | Response |
|---|---|
| Enter current password for root | Press Enter |
| Switch to unix_socket authentication | N |
| Change the root password | Y |
| New password | 12345 |
| Re-enter new password | 12345 |
| Remove anonymous users | Y |
| Disallow root login remotely | Y |
| Remove test database and access to it | Y |
| Reload privilege tables now | Y |

The exact prompts may vary depending on the MariaDB version.

The password must match the database configuration in
`bin/db.js`. These credentials are intended for this local
classroom project and should not be used in production.

### 4. Start MariaDB

Make sure the database service is running:

```bash
sudo service mariadb start
```

### 5. Create the Comments Table

If the comments table was not automatically created during
installation, run:

```bash
mariadb -u root -p < setup_scripts/create_comments_table.sql
```

### 6. Start the Application

Run the following command to start the Express server:

```bash
npm start
```

### 7. Access the Website

**GitHub Codespaces:**

- Navigate to the Ports tab.
- Locate port 3000.
- Select Open in Browser.

## Design Decisions

### Modern Artisan Design

I wanted the website to have a modern cozy cafe style.
I wanted it to look clean, warm and welcoming.
I used the dark green, saffron, and seasalt colors provided
in the brand guidelines.

I decided to alternate the placement of images and text
throughout the website. This is especially noticeable on
the homepage and menu page. I felt this provided more visual
variety without making the website too complicated.

### Photography

I chose to use real stock photography rather than
AI-generated images. I looked for photographs that had
similar lighting, darker backgrounds, and warm colors
to maintain a consistent appearance throughout the website.

### Menu Organization

I separated the menu into different categories so that
customers could easily find what they were looking for.
I also used a table for the coffee menu because coffee
has different prices depending on the size.

### Responsive Navigation

I decided to keep all navigation links visible on mobile
devices. Since the website only has four main pages, I felt 
this was a simpler approach that would also make navigation 
more accessible.

## Edge Cases

### Server or API Unreachable

The comments form uses a try/catch block when sending a
request to the server. If the request fails, the website
displays a message asking the customer to try again later
instead of displaying a raw error or breaking the page.

### Whitespace-Only Comments

The server uses trim() to remove unnecessary whitespace
from the customer's name and comment. If either field is
empty after removing the whitespace, the submission is
rejected and an error message is displayed.

### Extremely Long Input

Names are limited to 50 characters and comments are limited
to 500 characters. These limits are enforced on both the
frontend and backend. Even if someone bypasses the HTML
character limit, the server will reject the submission.

### Cross-Site Scripting (XSS)

Customer comments are displayed using Pug's escaped output
syntax. This prevents HTML and JavaScript submitted through
the comments form from being executed in the browser.

Parameterized SQL queries are also used to help prevent
SQL injection.

### Comment Pagination

The server retrieves a maximum of 10 comments per page
using SQL LIMIT and OFFSET. Customers can navigate between
pages using Previous and Next links instead of loading
every comment at once.

## Challenges & Learnings

### Adapting the Starter Code

The provided starter code was originally designed for
a To-Do application. When I first tried to view the
website, the homepage was still attempting to retrieve
information from the To-Do database table.

I solved this by removing the unnecessary To-Do routes
and changing the homepage route to render the Pug template
directly.

This helped me better understand how Express routes,
Pug templates, and database queries work together.

### Image Sizing and Cropping

One challenge I encountered was getting the photograph
in the Other Drinks section to fit the size of the menu.

I initially tried adjusting object-position, but this
did not solve the problem. I also tried scaling the image,
but the section was still taller than I wanted.

I eventually used absolute positioning to prevent the
image from determining the height of the entire section.
I then used object-fit and object-position to adjust how
the image was cropped.

This helped me understand the difference between resizing
an image, positioning it, and controlling its container.

### Pug Indentation

While building the homepage, I accidentally placed the
Our Story section inside another section because of
incorrect indentation. This caused the layout to appear
differently than intended.

I corrected the indentation so that each section was
separate. This helped reinforce how important indentation
is when working with Pug.

## Citations

### Photography

Photographs used in this project were sourced from Pexels and Unsplash.

- [Eiliv Aceron - Donuts and Coffee](https://www.pexels.com/photo/6896287/) - Primary Homepage image.
- [Gema Saputera - Iced Drinks](https://unsplash.com/photos/U1ya6Yiokss) - Drinks Menu image.
- [Alfrd - Donut and Coffee](https://www.pexels.com/photo/3628508/) - About Us image.
- [Frostroomhead - Assorted Donuts](https://www.pexels.com/photo/13964113/) - Donut Menu image.
- [Nikita Krasnov - Coffee](https://www.pexels.com/photo/6006666/) - Coffee Menu image.

### Provided Course Materials

- [CS208 Full-Stack Starter Code](https://github.com/shanep/CS208-full-stack)
- Downtown Donuts Brand Guidelines - Provided logo, color palette, and typography.
- Downtown Donuts Menu PDF - Provided menu items, descriptions, prices, and business information.
- CS208 Final Project Instructions - Project requirements and client brief.

### Developer Resources

- [Google Fonts - Montserrat](https://fonts.google.com/specimen/Montserrat)
- [Google Fonts - Italianno](https://fonts.google.com/specimen/Italianno)
- ChatGPT (OpenAI) - Used for Extracting and cleaning
  up the original logos from the provided Brand Guidelines PDF.
  No AI-generated imagery was used.