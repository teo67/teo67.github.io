// list of projects to include:
// Discits
// Radish
// MY24 Dash
// MY25 BMS
// MY25 VCU
// MY26 general software architecture and electrical system
// CAN bootloader
// misc: sound designer, runner, openGL thing

const projects = document.getElementById("projects");

class Picture {
    constructor(path, caption) {
        this.path = path;
        this.caption = caption;
    }
}

class Project {
    constructor(name, dates, description, imagesPath) {
        this.name = name;
        this.dates = dates;
        this.description = description;
        this.imagesPath = imagesPath;

        const container = document.createElement("div");
        container.classList.add("project");

        const nameText = document.createElement("h1");
        nameText.innerText = name;
        nameText.classList.add("project-name");
        container.appendChild(nameText);

        const datesText = document.createElement("h1");
        datesText.innerText = dates;
        datesText.classList.add("dates");
        container.appendChild(datesText);

        const contents = document.createElement("div");
        contents.classList.add("contents");

        for(const item of description) {
            if(item instanceof Picture) {
                const outer = document.createElement("div");
                outer.classList.add("pic-frame");
                const pic = document.createElement("img");
                pic.classList.add("pic");
                pic.src = item.path;
                outer.appendChild(pic);
                const caption = document.createElement("p");
                caption.classList.add("caption");
                caption.innerText = item.caption;
                outer.appendChild(caption);
                contents.appendChild(outer);
            } else {
                const descriptionText = document.createElement("p");
                descriptionText.innerHTML = item;
                descriptionText.classList.add("description");
                contents.appendChild(descriptionText);
            }
        }
        container.appendChild(contents); 

        projects.appendChild(container)
    }
}

const allProjects = [
    new Project("Software for an electric racecar", "June 2025 - June 2026", 
        [
            "The MIT Formula SAE team designs and builds an electric racecar every year. \
            I led the software team for the 25-26 season, so I was responsible for making sure \
            our software ran correctly and reliably. The software team is divided into three subteams: \
            firmware, controls, and telemetry, and I focused primarily on firmware. \
            MY26 had a 4WD architecture with AMK motors/inverters, and 3 main CAN buses: critical, control, and sensor. \
            A rough CAN topology diagram is shown below.", 

            new Picture("img/can_topology.png", "CAN topology of the MY26 electrical system."),

            "With a few exceptions (IMD, Emeter, inverters, CAN current sensor, and tire temp sensors), \
            all of the nodes above involve custom PCBs running their own firmware and communicating with \
            each other. For most of our boards, we use STM32 MCUs and program them with C++, autogenerating HAL \
            code with the ST CubeMX tool for low-level operations. Compared to the previous season, our main changes were using a lightweight Linux OS \
            for the dashboard, and having dedicated CAN buses for sensor networks to support more dataflow. \
            After working with the electrical lead to design our system at a high level, \
            I took on a software/electrical integration role, handling bringup for most \
            of our boards and debugging integration issues between them. On the assembly side, I began by assembling the two primary \
            components of our low-voltage system, the Vehicle Control Unit (VCU) and the backplane, which handles power \
            distribution to other boards and low-voltage power channels such as cooling pumps (shown below, along with \
            our leftover telemetry PCB from last year on the left).", 

            new Picture("img/backplane.png", "Backplane (back), telemetry (left), and VCU (right)."),
            new Picture("img/segments.jpg", "Our battery segment boards, after a long day of soldering."),

            "I also assembled a number of other PCBs, including most of our battery segment & carrier boards. We order most of our boards \
            either blank or partially assembled, so assembling is a fair amount of work. The rest of my assembly work was mainly \
            harnessing, as our electrical system involves tons of harnesses between boards and boxes. I handled the internal wiring \
            in our 'MegaLV' low-voltage box pictured below, and did cable assembly for some of our external harnesses as well.", 

            new Picture("img/megalv_side.jpg", "Side view of MegaLV right after assembly."),
            new Picture("img/megalv_top.jpg", "Top view of MegaLV from competition."),

            "As I mentioned, I also handled board bringup, often debugging bizarre electrical and firmware issues while trying to validate \
            the peripherals on each board. We use a few different communication protocols (I2C, SPI, UART, CAN) to talk to \
            peripherals and other boards, and I spent much of my time debugging communication issues, as communication is \
            one of the most difficult aspects in a distributed, heterogeneous system like this one.",

            new Picture("img/bench.jpg", "EE early stage integration bench setup."),
            new Picture("img/basiccar.jpg", "Our car, from the day it drove the first time."),

            "On the software side, I started by running vehicle simulations to determine coarse car parameters like mass and center of gravity \
            that we would need to shoot for to achieve our desired performance at competition. I then rewrote a good portion of our \
            firmware stack to modernize our CAN library and make well-defined hardware abstractions so that our software testing system \
            could cleanly simulate communication with peripherals and other boards. I also implemented a custom CAN bootloader which is listed \
            as a separate project below. From there, I spent the rest of the time throughout the year continuously debugging, fixing, and improving \
            firmware in response to electrical changes, bugs, and user requests - about 850 commits over the course of the year. We were able to get \
            our car driving in April, at which point I took on more of a testing role, debugging issues that arose during testing and \
            coming along on most of our testing trips to help out from the electrical/software side. After a couple months of testing, \
            we attended the FSAE electric competition in June and improved from the previous year in all 3 of the short events. For the endurance event, \
            we were on track to have one of the fastest and most efficient endurances at the competition, which would've put us around 5th out of 88 overall, \
            but unfortunately we ran into a minor mechanical issue about halfway through and were not allowed to continue driving, putting us \
            in 20th place overall. Nevertheless, the car we built was likely the fastest in team history and I'm quite proud of our team.",

            new Picture("img/raintest.jpg", "A tense moment during rain test."), 
            new Picture("img/exec.PNG", "The MY26 executive team (those who made it to competition)."),
            new Picture("img/software.PNG", "The MY26 software team (those who made it to competition).")
        ]),
    new Project("Custom CAN bootloader", "November 2025 - December 2025", 
        [
            "I designed a custom CAN bootloader/programmer for firmware on the MY26 racecar. As you can see in the CAN topology \
            diagram above, we have quite a few boards that all have STM32s which need to be programmed, and previously, we had to \
            plug an STLink into each board to program it separately. This has a couple of major downsides: first, it's much harder to \
            waterproof external boards (like our sensor nodes) when you have to leave an STLink header accessible, and second, having to \
            program each board separately means that most boards don't get programmed very often, and it's easy to have version mismatch issues \
            in our CAN layer, which is hard to debug. The CAN bootloader takes advantage of the fact that all of our boards are connected via \
            CAN buses already, and so we can just send binaries over CAN and have boards reprogram themselves. A programmer can now plug in to a single \
            STLink (or any UART connection) and program all boards on the car with a single command.",
            new Picture("img/jank_boot.jpg", "My first CAN bootloader bench, two old VCUs soldered together."),
            new Picture("img/my26_boot.jpg", "Using the CAN bootloader to program the entire MY26 car."),
            "There are a couple of nuances here. First, not all of our boards are on the same CAN bus, so some forwarding has to be done. \
            I designed the CAN bootloader to support an arbitrary graph of CAN buses, and boards will independently compute the topology of the CAN \
            network at initialization time, no hardcoding required. Second, a number of concurrency issues arise, and the protocol is designed to deal with \
            ambiguities in concurrency in the beginning so that all programming is unambiguous. In particular, all boards are programmed with roughly the same \
            bootloader binary (with the exception of the pinout and a human-readable board name), and a priori nobody knows who else is on the network. \
            With these challenges in mind, I designed a protocol with the primary design goal of avoiding possible miscommunication/misinterpretation \
            of data - preventing accidental flashing is prioritized over preventing dropped messages and failed flashes.",
            "Once all boards have jumped into the bootloader, the client does a DFS of the CAN graph in real time which uses the nodes \
            it has discovered so far to probe each CAN bus and assign a unique byte ID to each node it finds. After the probing step, \
            each board has built up an internal 'router table' which tells it which bus (if any) it should forward a client message to, \
            indexed by the byte ID in the message address, as well as a 'return address' that tells it which bus it should use to forward \
            messages back to the client. The algorithm guarantees that boards built up consistent and optimal router tables, so that each message \
            sent follows exactly one shortest path to reach its destination.",
            new Picture("img/bootloader_arch.png", "An example CAN bus graph."),
            new Picture("img/bootloader_probe.png", "A message to the sensornode follows the shortest path."),
            "From here it is smooth sailing - the client simply selects a board ID to program and sends addressed messages to that board \
            with the contents of the binary. The board reprograms its flash in real time and sends ACKs back. Note that the binary sits in the first 32Kb \
            of flash, whereas the user code occupies the remaining flash. Once the client is done programming, it tells all boards to jump to user code.", 
            "I made a simply python app for the client, so that users can easily spin up the bootloader and choose which boards to program with which binaries. \
            This app is then integrated into our Makefile system, so that users can use existing infrastructure to program boards as usual, \
            and run 'make car' to program the entire car. The bootloader also supports self-updating, where it programs a copy of itself into user flash, jumps \
            to that copy, and then uses that copy to program an updated version of itself back into bootloader flash."
        ]
    ), 
    new Project("Power management PCBs for a prosthetic knee", "June 2025 - August 2025",
        [
            "I worked at the MIT Biomechatronics Lab during the summer of 2025, starting out mainly on firmware. \
            I also helped out on the electrical side, designing a new revision of the power distribution board for the \
            prosthetic knee. It's a simple board that steps down 48V to 12V and allows GPIO control of a 48V rail to provide \
            power to the inverter. I updated the parts and redid the layout, and added an emergency stop button that sends \
            a disable signal to the inverters.",

            new Picture("img/assembly_line.jpg", "My assembled boards, after a few days of validation."),

            "I also designed a new 'header board' that screws in on top of the power board and connects to a bunch of GPIO pins \
            on the main compute board. The header board supports two CAN buses, a 32-bit ADC, and an IMU. After designing these boards, \
            I sent out and assembled a few copies of each, and then tested each one to make sure they were all fully functional. This \
            was my first real experience with soldering PCB components and making simple harnesses.",

            new Picture("img/header_board.PNG", "The first revision of the header board."),
            new Picture("img/knee.jpg", "Testing out my new PCBs integrating with the prosthetic knee.")
        ]
    ),
    new Project("Vehicle control & battery management firmware", "June 2024 - June 2025", 
        [
            "During my 2024-2025 season on the Formula SAE electric team, I worked on firmware across the car. However, my two main projects \
            were firmware for the Vehicle Control Unit (VCU) and Battery Management System (BMS). The VCU is the central PCB on the car, \
            responsible for communicating with all the other boards and maintaining a state machine (shown below) to ensure \
            that the car always behaves safely. It's also responsible for determining the torque output to the inverters, \
            and a few other miscellaneous tasks. Although we already had code for the VCU from several years ago, it was \
            getting to the point where it was outdated and hard for anyone to understand, so I was tasked with rewriting \
            it. After doing so, I wrote a test suite to ensure that things would go as I expected and to prevent regressions. \
            I also added new features, such as a command system that makes use of UART DMA to send commands to the VCU over serial.", 

            new Picture("img/state_machine.png", "A simplified state machine diagram of the VCU."),
            new Picture("img/my25_eeob.jpg", "The day we spun the motors with the full HV/LV system, which we call EE on bench."),

            "The BMS, which was completely redesigned that season, is responsible for monitoring our high-voltage battery. To do so, it's attached to a \
            circular chain of proprietary ADBMS chips (12 of them), each of which is connected to up to 16 \
            battery cells and 18 thermistors (the ADBMS only has 10 GPIO ports for auxiliary input, so we \
            use one for a 2-way mux which allows us to read 18 inputs from the 9 remaining ports). We \
            communicate with the ADBMS over 2 ISOSPI buses which go in opposite directions around the \
            chain, so that if one link breaks we can still communicate with all chips. The BMS controls the \
            ADBMS chips by periodically triggering ADC reads to measure the voltage across each cell and \
            the temperature of each thermistor, as well as periodic register reads to access the results of these \
            measurements and status information. It stores measurement results and status information to \
            determine the state of about 1000 different faults and sends general information over CAN for \
            the VCU to read. The BMS also has an SD card, to which measurements and fault information \
            are written periodically. I wrote the BMS code from scratch over winter break (once I was finished testing the \
            VCU) and then tested it in January-March and - after many difficulties communicating with the \
            ADBMS - we had a robust, working version that could successfully monitor our battery!",

            new Picture("img/bms_arch.png", "A sketch of the BMS hardware architecture."),
            new Picture("img/my25_bms.jpg", "Getting the Rev 1 BMS working over Winter Break."),

            "I worked on a couple other projects as well. We transitioned to a 4WD architecture in the MY25 season, \
            and I handled the firmware side of communicating with our new AMK inverters. Additionally, I helped program our \
            new telemetry board and debugged the new telemetry system in general (that year, we switched to a new architecture \
            which involved transmitting live over both WiFi and radio to a Pi).",

            new Picture("img/telem_self.jpg", "Random selfie with the telemetry board."),
            new Picture("img/amk.jpg", "Our first bench setup with the AMK inverter and motor.")
        ]
    ), 
    new Project("The Radish programming language", "February 2022 - October 2022", 
        [
            "I designed and implemented a custom programming language called <a href=\"https://radishpl.com/\">Radish</a>. Radish is quite similar to JavaScript, \
            which was my favorite language at the time (shame). It's dynamically typed and supports nice features like \
            classes, inheritance, overloaded getter/setter functions, and public/private members. I wrote an <a href=\"https://github.com/teo67/Radish\">interpreter</a> in \
            C# that converts input files into streams of lexical tokens, then assembles an abstract syntax tree and traverses \
            the tree to execute functions.", 
            
            new Picture("img/radish_parser.png", "Example Radish AST."),
            new Picture("img/radish_website.png", "Sample code from the Radish website."),

            "I then wrote a <a href=\"https://github.com/teo67/Radish-Extension\">language extension</a> for VSCode to provide syntax highlighting, autocomplete, error info, etc. It \
            does semantic analysis on the input file and is able to determine the type and shape of variables and object fields \
            in the program, and overall it is quite helpful for programming.", 

            new Picture("img/radish_extension.png", "Simple autocomplete example."),

            "I also wrote a native <a href=\"https://github.com/teo67/Radish-Standard-Library\">standard library</a> (i.e. the library is written in Radish). The library implements standard \
            features like math functions, data structures and algorithms, and file I/O. It also has a fun drawing library which \
            allows you to create drawings and render them in bitmap form. The library itself is instrumented with a basic unit test \
            system, which gives an idea of the versatility of Radish.", 

            new Picture("img/radish_stdlib.png", "Sample code from the standard library."),
            new Picture("img/radish_image.png", "A picture I drew using a few lines of Radish."),

            "After making Radish, I've used it to write a number of simple scripts, such as a \
            <a href=\"https://github.com/teo67/Radiculus\">derivative calculator</a>, a \
            <a href=\"https://github.com/teo67/radish-chess\">chess game</a>, \
            and a <a href=\"https://github.com/teo67/fourfours\">four-fours solver</a>."
        ]
    ),
    new Project("Discits, Pokémon for Discord", "November 2020 - February 2022", 
        [
            "I designed and implemented a knock-off Pokémon game called <a href=\"https://github.com/teo67/DiscitsPublic\">Discits</a> that runs as a Discord bot. \
            Discits has a full open-world map I tiled out in Unity, as well as a large array of monsters to catch, \
            moves to learn, and trainers to battle. It supports an interactive battle system where you can battle other players, \
            and uses MongoDB to keep track of players' progress, monsters, and items. Users can also trade items, buy items in the shop, \
            collect daily rewards, etc, in addition to the main gameplay of exploring the world and leveling up their monsters. \
            Like Radish, I made a website for Discits as well, although I've taken it down since I'm no longer paying for the bot.",

            new Picture("img/discits_map.png", "Discits uses emojis to display the map to the user."),
            new Picture("img/discits_website.png", "A screenshot from the Discits website."),

            "All in all, Discits has more than 90 trainers, 40 items, 60 monsters, and 60 attacks, all hand coded! The combat system \
            basically implements the entire Pokémon system, although in some cases the math is slightly different. Discits was my first \
            large software project and I had a lot of fun playing it with friends.",

            new Picture("img/discits_trainer.png", "Every trainer in the game implements special logic to determine their behavior.")
        ]
    ),
    new Project("Misc.", "n/a",
        [
            "A few miscellaneous small projects: <br>\
            * <a href=\"https://teo67.github.io/sounds/\">A web interface for designing waveforms with a simple interpreted language.</a> <br>\
            * <a href=\"https://teo67.github.io/path/\">A web interface to test a path-planning algorithm I wrote for the Arcturus team.</a> <br>\
            * <a href=\"https://github.com/teo67/runner\">A platformer engine with 2D physics and a level designer.</a> <br>\
            * <a href=\"https://github.com/teo67/lidPublic\">A programming language that runs in Discord.</a> <br>\
            * <a href=\"https://github.com/teo67/MaybeRenderer\">A simple rendering engine that wraps OpenGL.</a> <br>\
            Some class projects that don't have public code: <br>\
            * <a href=\"https://www.dropbox.com/scl/fi/q28ugwv7acfsg0kjxkpzm/roadrunner_v2.mov?rlkey=h4hji9djmnbtab2h67eozn1hy&st=zhdrjizw&dl=0\">Optical flow sensor for 6.205 (FPGAs).</a> <br>\
            * SQL database implementation for 6.5831 (Databases). <br>\
            * Dynamic language interpreter, bytecode compiler, optimized bytecode VM for 6.1120 (Dynamic Languages). <br>\
            * Optimized chess solver for 6.1060 (Software Performance)."
        ]
    )
]