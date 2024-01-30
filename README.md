# A3 SPA

## Description

The application is a Personal Web Desktop (PWD) that comes with three window applications, which are applications that multiple windows can be opened of simultaneously and are independent of each other. Windows  can be opened by clicking on the applications in the bar at the bottom of the PWD.

One of the applications is a Memory Game, where pairs of images are randomly placed face-down and the player has to find all the pairs of the same images.

Another application is Messages where users are connected to a server, which broadcasts all the messages that it receives to all connected users.

The last application is a Quiz Game (A2) where the user get's 10 seconds to answer each question and get's the 5 fastest players to answer all the questions get to have their names on the scoreboard.

![PWD with Memory Game and Messages](.img/pwd1.png)
![PWD with Quiz Game](.img/pwd2.png)

## Start the application

First clone the repository into the directory of your choosing:

`$ git clone git@gitlab.lnu.se:1dv528/student/sk224ap/a3-spa.git`

### Start the Quiz Game

To be able to play the Quiz Game inside the PWD you first have to start it. 

You can follow the instructions to start the Quiz Game by going to: https://gitlab.lnu.se/1dv528/student/sk224ap/a2-quiz

After you follow those instructions, open the code for the A3 PWD application that you cloned to a local directory earlier, go to `src/js/main.js` and on `line 145` insert the url which the Quiz Game is served from as the second parameter in the createWindow() method. For example, if the served url (of the Quiz Game) is http://localhost:4173/ the line should look like this: `createWindow('Quiz', 'http://localhost:4173/', '../img/quiz.png')`

### Start the PWD

In a terminal move into the a3-spa directory locally, build, and run the server:

`$ cd a3-spa`\
`$ npm run build`\
`$ npm run serve`

Follow the url that the server serves you and add `page.html` at the end. For example, if you are served the PWD on the url http://localhost:5173/ then in your browser you can access the PWD at http://localhost:5173/page.html .