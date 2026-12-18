GitHub Profile Finder

Search any GitHub username and instantly see their profile details and public repositories, powered by the GitHub REST API.


<!-- Add a screenshot of your app as screenshot.png in the repo root -->
Features
Search any GitHub user by username
Profile card with avatar, name, bio, location, followers, following and public repo count
List of the user's public repositories
Link through to the full GitHub profile
Error message when a username doesn't exist
Tech Stack
HTML
CSS
JavaScript
GitHub REST API
<!-- Edit this list to match what you actually used (React, Bootstrap, etc.) -->
Getting Started
Clone the repository:
bash
git clone https://github.com/vidhimeshram/gitHub-profile-finder.git
Go into the project folder:
bash
cd gitHub-profile-finder
Open index.html in your browser.
<!-- If it's a React/Node project, replace step 3 with: npm install && npm start -->
How to Use
Type a GitHub username into the search box.
Press Enter or click Search.
View the profile details and repositories.
API Used

Data comes from the public GitHub API:

https://api.github.com/users/{username}
https://api.github.com/users/{username}/repos

Unauthenticated requests are limited to 60 per hour per IP. If you hit the limit, wait a while and try again.

Project Structure
gitHub-profile-finder/
├── index.html
├── style.css
├── script.js
└── README.md
<!-- Update to match your real files -->
Future Improvements
Dark mode
Repository search and filtering
Pagination for users with many repos
Show top languages per user
Author

Vidhi Meshram GitHub: @vidhimeshram
