document.addEventListener("DOMContentLoaded", function() {
    let hold = 0;
    const info = document.querySelector('.project-info');
    const overlay = document.querySelector('.blur-overlay');
    const folders = document.querySelectorAll(".folder");
    function openInfo() {
        overlay.classList.add('active');
        hold = 1;
        info.classList.remove('inactive');
        info.classList.add('active');
        info.classList.remove('posdown');
        info.classList.add('posup');
    }
    function closeInfo() {
        overlay.classList.remove('active');
        hold = 0;
        info.classList.remove('active');
        info.classList.add('inactive');
        info.classList.remove('posup');
        info.classList.add('posdown');
    }
    folders.forEach(folder => {
        folder.addEventListener("click", function(e) {
            let id = e.currentTarget.id;
            e.stopPropagation();
            if (hold === 0) {
                openInfo();
                switch(id) {
                    case "P1":
                        document.getElementById("projname").innerHTML = "<h1>Portfolio</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>The very website you're currently seeing!</b></p>
                                                                        <p>This is my portfolio, a website in which I will submit projects of mine, and introduce myself, as well as how I got here!</p>
                                                                        <p>Made to showcase our skills in learning HTML, CSS, and JavaScript, to put together our first school project of learning at Epitech. You will discover, here, who I am, my educational and professional background, as well as my projects and experiences.</p>
                                                                        <h2>Content</h2>
                                                                        <h3>Presentation</h3>
                                                                        <p>You will find a detailed explanation of who I am, and what my current goal is. You will also get to learn my skills, such as languages I can speak, and languages I have programming knowledge of. Lastly, you'll get to see my personal interests.</p>
                                                                        <h3>Background</h3>
                                                                        <p>My studies, and job positions are documented here. You will first see my educational background, and how I got to where I am today. Then, you will see where I've worked in the past, and present.</p>
                                                                        <h3>Projects</h3>
                                                                        <p>The page you're viewing currently. It hosts folders documenting each of my projects, both professional projects, and personal projects.</p>
                                                                        <h3>Contact</h3>
                                                                        <p>If you wish to access my socials, you may do so on this page. You will also have the possibility of sending me an email via the website itself.</p>
                                                                        <h2>Artistic direction</h2>
                                                                        <p>One of the key elements about this project was to give this portfolio an artistic direction. I've settled on the aesthetic you can see here, designed after the Windows 7 operating system, which proved to be very challenging, but also a very good learning experience</p>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>As you can see, it's fully up and running! Using Git Pages, I was able to make this website public, and keep it updated every time a change is brought to the repository.</p>`;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <a href="https://github.com/RubenBMartins/Portfolio"><img id="githubLink" src="../1-visual_resources/icons/contactIcon2.svg" alt="Access Github Repository"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    GitHub
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P2":
                        document.getElementById("projname").innerHTML = "<h1>Robotic Arm</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of writing a program to control a robotic arm, via Arduino, with a digital interface built in Java!</b></p>
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/Robot1.png" alt="Arduino board">
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/Robot2.png" alt="Arduino board with batteries">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    The arduino board
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    Batteries to make it portable
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/Robot3.jpg" alt="The robotic arm holding a screwdriver">
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/Robot4.jpg" alt="The robotic arm">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    The robotic arm holding a screwdriver
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    The robotic arm
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        <p>The intent of this project was to help people with motor disabilities to control a robotic hand with a digital interface on mobile to be able to play chess.</p>
                                                                        <h2>Programming the Arduino board</h2>
                                                                        <h3>Motor functions</h3>
                                                                        <p>We were given some basic code to start off from, documentation, and free access to the internet, in order to help with coding. Then, by looking at the board itself, knowing what output on the board handles which servomotor, I was able to make the robotic arm move around.<p>
                                                                        <h3>Setting boundaries</h3>
                                                                        <p>The servomotors couldn't rotate freely due to physical constraint, as well as weight distribution, and general angle limits. As such, angle boundaries had to be set for each servomotor.<p>
                                                                        <p>I had to ensure that the servomotors couldn't reach certain angles that would cause physical damage to the articulations</p>
                                                                        <h2>Physical maintenance</h2>
                                                                        <h3>Initial maintenance check</h3>
                                                                        <p>In the state it was given to us, some of the servomotors were mounted the wrong way around, which led the arm to have decreased mobility ranges, and a generally unpractical design. As such, we had to disassemble it, and reassemble it correctly</p>
                                                                        <h3>Periodical wearing maintenance</h3>
                                                                        <p>The bolts would come loose and cause issues periodically, necessitating additional time to ensuring the bolts are tightened correctly</p>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>Time constraints led to it never being completed, although it works! Using the interface, you were able to make it move each joint separately. The biggest part of the project was there, what was needed was extra work on the interface, as well as set functions in the Arduino code to give it specific motions.</p>`;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P3":
                        document.getElementById("projname").innerHTML = "<h1>Dome House</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of designing a wooden mock-up for a dome-shaped house that could rotate depending on the seasons, in partnership with "Les Cordées de la réussite"!</b></p>
                                                                        <p>The objective of this rotating feature would be to align with the sun, paired with a smart design for windows, to have more, or less sun shining inside, respectively depending on colder, and warmer seasons.</p>
                                                                        <h2>3D modeling</h2>
                                                                        <p>The project first required the use of Solidworks, a 3D modeling CAD software, to shape the mock-up of the dome-shaped house. From designing the wood pieces that would then be laser cut, the aluminum pieces bent into place to house the motor, every constraint and ideas first went through this designing process.</p>
                                                                        <h2>Workshop</h2>
                                                                        <p>Following this process, we would then have to get the files of these pieces to multiple machines, and then be able to create these pieces. With these pieces, we could assemble the model, and ensure our decisions were correct</p>
                                                                        <h2>Commercial price quote</h2>
                                                                        <p>The idea was for a motor to spin the wooden base of the mock-up to allow it to spin, and showcase the mechanic of the model. To do that, we had to make a commercial price quote, and order the motor.</p>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>Due to limited time, the project wasn't able to be completed, but still served great use for the future of the project, and acted as a solid basis for the next people who will be using it to continue. With the mock-up model mostly complete, the most of the project was already done.</p>`;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P4":
                        document.getElementById("projname").innerHTML = "<h1>Candela Production Line</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of retrofitting a production line by Astriane, the Candela production line!</b></p>
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/candela1.jpg" alt="Machine Candela 1">
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/candela2.jpg" alt="Machine Candela 2">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    Candela 1
                                                                                </th>
                                                                                <th class="tablesizecandela">
                                                                                    Candela 2
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        <p>Programming, 3D modeling, workshop interventions, this project has it all.</p>
                                                                        <p>This production line is divided in two machines, both of which I've worked on to some extent, as it was a class project.</p>
                                                                        <h2>Candela 1</h2>
                                                                        <p>This machine takes paraffin, optional colored dyes, and compresses it into a candle shape.</p>
                                                                        <h2>Candela 2</h2>
                                                                        <p>This machine takes the solidified paraffin, inserts the wick, the aluminum cover, and delivers it inside boxes thanks to an unstacker.</p>
                                                                        <h2>The project</h2>
                                                                        <h3>Workshop</h3>
                                                                        <p>Disassembling, reassembling, getting measures, and placing new pieces, required physical work at the workshop. This aspect was crutial to getting the proper data for 3D modeling mock-ups of each machine from the production line.</p>
                                                                        <h3>3D modeling</h3>
                                                                        <p>I was put in charge of the 3D model of Candela 2, being very experiences with Solidworks. I was able to assemble the machine digitally, handle its constraints, and animate it to showcase how it works. Taking measures in the workshop was crutial to ensure the machine was accurate, with a certain leeway of precision.</p>
                                                                        <h3>Programming</h3>
                                                                        <p>I was tasked to handle the programming of the <b>P</b>rogrammable <b>L</b>ogic <b>C</b>ontroller (PLC), so it could communicate with the <b>H</b>uman-<b>M</b>achine <b>I</b>nterface (HMI), and ensure that HMI input would actually update the state of the machine, so that it could be operated without needing to manually turn on switches in the electrical panel.</p>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>Very far into the development, with a couple issues, we were able to carry it out to a state of near completion. Only minor changes needed to be done, but it was entirely functional, and the machines could be directed from their respective HMIs.</p>`;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <a href="candela/candela.html"><img class="next" src="../1-visual_resources/icons/continueIcon.svg" alt="Click to access detailed page"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <a href="../documents/candela-document.pdf"><img class="pdf" src="../1-visual_resources/icons/pdfIcon.svg" alt="Click to view pdf"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <a href="https://docs.google.com/presentation/d/1nWO6oQ89PrLvnzdyh2xenSsWTIfK-lB4FbLpewZTwEo/edit?usp=sharing"><img class="ppt" src="../1-visual_resources/icons/pptIcon.svg" alt="Click to view slide presentation"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    Details
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Project document
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Project slide
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P5":
                        document.getElementById("projname").innerHTML = "<h1>Music Application Melody</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of programming an application that can play music tracks, and display information about the music file, in Python, using the Pygame module!</b></p>
                                                                        <p>The initial objective stems down from a personal reason, that being, having a complete library of thousands of music tracks on mobile, but no way to play them on my computer, reliably, in playlists.</p>
                                                                        <p>This music app is planned to connect to any device, or take any locally stored file, to design playlists, or play audio from another device from its native audio output.</p>
                                                                        <h2>Initial idea</h2>
                                                                        <p>Initially, this project didn't have the bluetooth aspect in mind, as connecting a phone via USB is possible to access the files.</p>
                                                                        <p>However, Python cannot interpret other devices as local files, needing complex workarounds to make it work even remotely similarly.</p>
                                                                        <h2>Bluetooth</h2>
                                                                        <p>Microsoft store has a free app available called Bluetooth Audio Receiver. From this app, I was able to gather that Bluetooth would work perfectly for this project. As such, after finishing the local file aspect of the app, the next plan is to find a way to add Bluetooth connectivity.</p>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>Development on the app is slow, and somewhat inconsistant due to bigger projects taking the lead, but it is still being worked on! Currently, the plan is to make it able to play musics in a local folder contained in the project directory, reliably.</p>`;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <a href="https://github.com/RubenBMartins/Melody"><img id="githubLink" src="../1-visual_resources/icons/contactIcon2.svg" alt="Access Github Repository"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    GitHub
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P6":
                        document.getElementById("projname").innerHTML = "<h1>Smart Fridge</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of brainstorming, for a theoretical company, a way to bring it back on the market, by releasing a smart fridge that has revolutionary, or uncommon features. It will be brought to fruition with professional documentation, mainly, a GANTT timeline!</b></p>
                                                                        <h2>Current direction</h2>
                                                                        <p>The current direction for this project is to develop a fridge specifically made for professional workers:</p>
                                                                        <ul>
                                                                            <li>Adding censors to detect excessive temperature shifts, and whether or not the fridge is plugged in, to detect outages.</li>
                                                                            <li>Standardized automatic expiration date (14 days for cheese products, for example)</li>
                                                                            <li>A way to link the smart fridge to devices to notify remotely</li>
                                                                            <li>Possible additions:
                                                                                <ul>
                                                                                    <li>An intuitive system to memorize what is put in the fridge with a barcode or a receipt.</li>
                                                                                    <li>A pedal to elevate the fridge to be able to clean underneath</li>
                                                                                </ul>
                                                                            </li>
                                                                        </ul>
                                                                        <p>These ideas were brainstormed thanks to a discussion led with someone who works in a bakery. They were able to give us insight on what might be optimal, without being too convoluted.</p>
                                                                        <p>This project is, currently, still in the making, no further information are currently available. Expect more information towards the project's end!</p>`
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    case "P7":
                        document.getElementById("projname").innerHTML = "<h1>2D game: Happy Hour</h1>";
                        document.getElementById("projdesc").innerHTML = `<p><b>This project consists of programming a video game using Java, using the JavaFX module, to bring it to life, in 3 weeks.</b></p>
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    <img src="../1-visual_resources/project_images/HappyHourPreview.png" alt="Preview of Happy Hour">
                                                                                </th>
                                                                            <tr>
                                                                                <th class="tablesizecandela">
                                                                                    Happy Hour
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        <p>The player takes on the role of Melvin, a bartender at a chic bar. During a 5-minute evening shift, he must prepare and serve drinks to an ever-increasing number of demanding customers, handle payments, and kick out unwanted guests—especially costumed children who sneak up to the bar.</p>

                                                                        <p><b>Game objective:</b> Finish the evening with the highest possible score (sales + tips).</p>
                                                                        <p> My teammate was assigned with the underlying logic of the game (behavior of elements in the game), while I was assigned with everything related to visuals (JavaFX, pixel art.)</p>
                                                                        <h2>How to play the game</h2>
                                                                        <p>Java 17 or later and Maven are required to run this project, and currently, the project can be run using mvn javafx:run command in a terminal window</p>
                                                                        <table class="projectgridgeneral">
                                                                            <tr>
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Action</b></th> 
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Control</b></th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Pick up glass/ingredient/tool</th> 
                                                                                <td class="projectgridbox">Left-click on element</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Serve customer</th> 
                                                                                <td class="projectgridbox">Left-click on customer</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Kick out customer</th> 
                                                                                <td class="projectgridbox">Right-click on customer</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Use recipe book</th> 
                                                                                <td class="projectgridbox">Left-click on the book icon</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Settings</th> 
                                                                                <td class="projectgridbox">Left-click on the gear icon</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Pause/resume</th> 
                                                                                <td class="projectgridbox">Spacebar</td>
                                                                            </tr>
                                                                        </table>

                                                                        <p>To prepare a drink, you must:</p>

                                                                        <ul>
                                                                            <li>Pick up the glass first (without a glass, the other items won't work.)</li>
                                                                            <li>Add the ingredients in the order listed in the recipe: alcohol, syrup, juice or soda, ice cubes, garnish.</li>
                                                                            <li>For a cocktail: use the spoon (stirred) or the shaker (shaken) depending on the cocktail.</li>
                                                                            <li>Click on the customer to serve them.</li>
                                                                        </ul>

                                                                        The recipes are in the recipe book. Each drink is rated on a scale of 10 (ingredients, order, glass, technique), and the customer pays **price × rating / 10**, plus a tip that depends on the rating, speed, and type of customer.



                                                                        <h2>The customers</h2>
                                                                        <p>In this game, you will find 5 types of customers:</p>
                                                                        <table class="projectgridgeneral">
                                                                            <tr>
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Customer</b></th> 
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Characteristics</b></th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Regular</th> 
                                                                                <td class="projectgridbox">None</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Hurried</th> 
                                                                                <td class="projectgridbox">Short patience, speed bonus doubled</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Picky</th> 
                                                                                <td class="projectgridbox">Short patience, speed bonus doubled</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Generous</th> 
                                                                                <td class="projectgridbox">Long patience, tip and drinking time doubled</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">Child</th> 
                                                                                <td class="projectgridbox">Must never be served</td>
                                                                            </tr>
                                                                        </table>

                                                                        <h2>Endings</h2>
                                                                        <p>This game has two possible endings, with the end score shown in the top 10 leaderboard:</p>

                                                                        <ul>
                                                                            <li><b>Winning:</b> Serving clients until the bar closes (5 minutes)</li>
                                                                            <li><b>Losing: 10 customers lost, or a child was served</b></li>

                                                                        </ul>

                                                                        <h2>Debug keys</h2>
                                                                        <p>This game has debug keys to test out features:</p>
                                                                        <table class="projectgridgeneral">
                                                                            <tr>
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Key</b></th> 
                                                                                <th class="projectgridbox" style="text-align: center;"><b>Action</b></th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">E</th> 
                                                                                <td class="projectgridbox">Summons a child</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">N</th> 
                                                                                <td class="projectgridbox">Advances to the next gameplay phase</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">O</th> 
                                                                                <td class="projectgridbox">Summons a random customer</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="projectgridbox">A</th> 
                                                                                <td class="projectgridbox">Skip to the last 15 seconds</td>
                                                                            </tr>
                                                                        </table>
                                                                        <h2>Where is the project now?</h2>
                                                                        <p>With what is essentially our demo completed, we are expecting an eventual release on itch.io, or a way to download the executable directly! And, while I'm unsure of when, I have plans of trying to develop the game further eventually!</p>
                                                                        `;
                        document.getElementById("projfoot").innerHTML = `
                                                                        <table class="tablestyle">
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    <a href="https://github.com/RubenBMartins/2DGame-HappyHour"><img id="githubLink" src="../1-visual_resources/icons/contactIcon2.svg" alt="Access Github Repository"></a>
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    <img class="exitButton" src="../1-visual_resources/icons/xIcon.svg" alt="Click to close project window">
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <th class="tablesize">
                                                                                    GitHub
                                                                                </th>
                                                                                <th class="tablesize">
                                                                                    Exit
                                                                                </th>
                                                                            </tr>
                                                                        </table>
                                                                        `;
                        break;
                    default:
                        document.getElementById("projname").innerHTML = "<h1>Project Name</h1>";
                        document.getElementById("projdesc").innerHTML = "Project Description";
                        document.getElementById("projfoot").innerHTML = "Project Footer";
                }
            }
        });
    });
    if (overlay) {
        overlay.addEventListener("click", function(e) {
            if (e.target === overlay && hold === 1) {
                closeInfo();
            }
        });
    }
    document.addEventListener("click", function(e) {
        const closeButton = e.target.closest(".exitButton");

        if (closeButton && hold === 1) {
            e.preventDefault();
            e.stopPropagation();
            closeInfo();
        }
    });
});
