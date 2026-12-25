# Syed Atiq Portfolio

**A responsive personal website presenting projects, skills and contact information.**

![Syed Atiq Portfolio project banner](docs/portfolio-banner.svg)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-D4A900?logo=javascript&logoColor=white)

## Overview

This static portfolio introduces Syed Atiq and links to selected web projects. The page includes an about section, skills, project cards and contact links.

## Structure

```mermaid
flowchart LR
    H[index.html] --> N[Page navigation]
    H --> S[About and skills]
    H --> P[Project cards]
    H --> C[Contact links]
```

The HTML file includes its CSS and JavaScript. JavaScript handles the mobile menu and scroll reveal behavior. Google Fonts supplies optional typefaces.

## Run locally

Clone the repository and serve the directory with Python 3.

```bash
git clone https://github.com/Syed-Atiq-pro/portfolio.git
cd portfolio
python -m http.server 8000
```

Open `http://localhost:8000`. The application is contained in `index.html`. Stop the server with Ctrl+C.

## Updating the site

Edit the sections in `index.html`. Check project links and the mobile navigation in a browser before publishing. The project descriptions and skill list should be kept in sync with the linked repositories.

[Open the GitHub Pages site](https://syed-atiq-pro.github.io/portfolio/).

## Author

[Syed Atiq](https://github.com/Syed-Atiq-pro) · [LinkedIn](https://www.linkedin.com/in/atiq-syed-159b6b372)
