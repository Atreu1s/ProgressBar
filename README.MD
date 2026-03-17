# Progress Bar
**Progress block** for use in mobile web applications.

## Content list

- [Stek](#stek)
- [About](#about)
- [Reusability](#reusability)
- [File Structure](#file-structure)
- [How to start a project](#how-to-start-a-project)
- [Result of the work](#result-of-the-work)

## Stek:
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

- **HTML** - page markup
- **CSS** - element styles
- **JAVASCRIPT** - functionality

## About

I split the code into two JS files. In one file, I indexed the HTML elements and passed it to a class I created in the second file.
The class has three methods:
1. setValue, which changes the stroke-dashoffset values ​​when a value is changed or entered, which affects the progress bar's fullness.
2. setAnimate, which adds a class and an animation that causes the main progress bar circle to rotate clockwise.
3. setHidden, which adds a class to the entire block with the properties display: none; opacity: 0;

### Reusability

``` JavaScript
    const ProgressBarElement = document.getElementById('progressbar'); // Add a new progress bar via selector (id)
    const progressBar = new ProgressBar(ProgressBarElement); // Initialize it into a class
```

## File Structure

```
ProgressBar
├─ css
│  ├─ reset.css
│  └─ style.css
├─ img.PNG
├─ img2.PNG
├─ index.html
├─ js
│  ├─ controll.js
│  └─ index.js
└─ README.MD

```

## How to start a project

1. git clone https://github.com/Atreu1s/ProgressBar.git
2. cd ProgressBar
3. Open the index.html file or use the "Live Server" extension for VS Code.


## Result of the work
![ProgressBarImg](img.PNG)
![ProgressBarImg](img2.PNG)
