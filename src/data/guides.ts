import type { Guide } from './types';

export const guides: Guide[] = [
  {
    slug: 'walk-in-cooler-not-holding-temp',
    title: 'Walk-In Cooler Not Holding Temp | Restaurant Repair USA',
    description:
      'Walk-in cooler running warm? Safe owner checks for the thermometer, door gaskets, an iced evaporator and the condenser, plus the signs it’s time to call a tech.',
    h1: 'Walk-in cooler not holding temperature: what to check before you call',
    card: 'Box running warm? Confirm the reading first, then check the door, the evaporator coil and the condensing unit.',
    icon: 'walkin',
    intro: [
      'When a walk-in can’t hold its temperature, every hour puts more of your inventory at risk. Most of the real causes need a refrigeration technician. A few, though, you can rule out yourself in about fifteen minutes: a bad reading, a door that isn’t sealing, a coil buried in ice, or a condenser that can’t breathe.',
      'This guide takes those checks in order, starting with how urgent things are right now, and ends with the signs that mean you should stop and call.',
    ],
    safety:
      'Stick to readings, doors, airflow and cleaning. Switch the unit off at its disconnect or breaker before you touch a coil or a fan. Never cut, loosen or open a refrigerant line: refrigerant work is regulated by the EPA and belongs to an EPA 608 certified technician. If you smell gas anywhere in the building, get everyone out and call the gas utility or 911 from outside.',
    sections: [
      {
        heading: 'First, decide how urgent it is',
        paragraphs: [
          'A box reading 42°F that held 38°F yesterday needs attention today. A box at 50°F and rising in the middle of prep is an emergency. The FDA Food Code, which Florida enforces, requires cold-held food at 41°F or below, so anything above that line is on the clock.',
        ],
        steps: [
          'Write down the box temperature and the time.',
          'Check again in 30 minutes to see which way it’s moving.',
          'If it’s climbing, move your most valuable and most sensitive product to your coldest working unit or onto ice.',
          'Keep the door closed as much as you can. A sealed box stays cold for hours on its own.',
        ],
      },
      {
        heading: 'Check 1: Make sure the reading is real',
        paragraphs: [
          'The wall display only reports what one sensor sees, and sensors drift. Set a stand-alone thermometer in a cup of water on a shelf about halfway up; the water smooths out the swings from door openings. After 15 minutes, compare it with the display.',
          'If the cup reads fine and the display reads warm, your food is safe and the fault is in the controls. Book a service call anyway. A sensor that reads wrong one way can read wrong the other way next time and hide a real failure.',
        ],
      },
      {
        heading: 'Check 2: The door, gasket, closer and curtains',
        paragraphs: [
          'The door takes more abuse than any other part of a walk-in and gets the least attention.',
        ],
        bullets: [
          'Gasket: shut a dollar bill in the door at several spots around the frame and tug it out. You should feel drag at the top, sides and bottom. A torn, hard or flattened gasket lets humid kitchen air in all day, which costs you temperature, power and frost on the coil.',
          'Closer and hinges: open the door about a foot and let go. It should swing shut and seal on its own. If it stops short, it will hang open during every rush.',
          'Sweep and strip curtains: look for daylight under the door and for torn or missing curtain strips. Each gap leaks warm air into the box.',
          'Recent traffic: was the door propped open for a delivery? A box that stood open for an hour can read high and still be healthy. Keep it closed for two hours, log the temperature as it falls, then judge it.',
        ],
      },
      {
        heading: 'Check 3: Look for ice on the evaporator',
        paragraphs: [
          'The evaporator is the fan and coil unit inside the box. If its coil is caked in frost or ice, air can’t pass through, and the box warms up even when the compressor is fine. The usual causes are a defrost system that isn’t finishing its cycle, humid air leaking past the door, or a unit that ran nonstop and skipped its defrost.',
          'If you can move the product somewhere cold, a manual thaw is a fair stopgap. Switch the unit off, prop the door and let the ice melt on its own, with towels or a pan ready. It often gets you a working cooler by morning while the defrost fault waits for a technician.',
          'Don’t chip, scrape or pry at the ice, and don’t use a heat gun. The coil tubing is thin, and one puncture turns a defrost repair into a refrigerant leak repair.',
        ],
      },
      {
        heading: 'Check 4: The condensing unit',
        paragraphs: [
          'The condensing unit holds the compressor and the condenser coil. You’ll find it above the box, in a nearby room, or up on the roof. Use your eyes and ears here, not tools.',
        ],
        bullets: [
          'Coil: is it coated in dust, flour or grease? A clogged condenser in a hot South Florida equipment room is one of the most common reasons a walk-in runs warm, and one of the easiest to prevent. With the power off, brush the fins gently along their direction and vacuum the loose dirt. No pressure washers, and don’t bend the fins.',
          'Fan: the condenser fan should turn whenever the compressor runs. A running compressor with a dead fan overheats fast.',
          'Clearance: nothing should be stacked against the unit. Boxes leaning on the coil block the air it depends on.',
          'Sound: a compressor that clicks on and off every few seconds, hums without starting, or won’t run at all points to start components or an electrical fault. Stop there and call.',
        ],
      },
      {
        heading: 'Check 5: Look at how the box was used today',
        paragraphs: [
          'Hot stock carried straight in from the stove, cases stacked in front of the evaporator fans, or a delivery unpacked with the door wide open can each make a healthy cooler look broken. Clear space around the evaporator so air can circulate, cool hot food before it goes in, and give the box an hour or two to show what it can really do.',
        ],
      },
      {
        heading: 'What a technician checks',
        paragraphs: [
          'A refrigeration technician measures refrigerant pressures, superheat and subcooling, tests the defrost timer, heaters and termination control, and checks the start components and how many amps the compressor pulls. If the charge is low, the system is leak-tested before anything is added. The usual culprits are worn start parts, failed fan motors, defrost components, tired door gaskets, or a condenser that went uncleaned for months. Found early, they’re usually modest repairs.',
        ],
      },
    ],
    callWhen: [
      'The compressor clicks on and off rapidly, hums but won’t start, or keeps tripping the breaker. Reset a breaker once at most.',
      'You see signs of a refrigerant leak: hissing, oily spots on lines or coil joints, or a system that runs constantly and never pulls the box down.',
      'The evaporator coil ices over again a day or two after a manual thaw.',
      'The condenser fan or the evaporator fans aren’t turning.',
      'The temperature keeps rising after you’ve worked through the checks.',
    ],
    service: 'commercial-refrigeration-repair',
    faqs: [
      {
        q: 'Can I add refrigerant myself to get through the weekend?',
        a: 'No. Refrigerant work is regulated and has to be done by a qualified technician. A low charge also means there’s a leak. Adding refrigerant without fixing the leak only buys a few days before you pay for the same gas again.',
      },
      {
        q: 'Why does my walk-in run warm only during busy shifts?',
        a: 'Door traffic, deliveries and hot product all add load at once. If the box recovers overnight, look at doors, gaskets and loading habits first. If it struggles every service even with good habits, have a technician check whether the system can keep up with the box.',
      },
      {
        q: 'Is it safe to thaw an iced evaporator myself?',
        a: 'Yes, if you let it melt on its own with the unit off and the product moved. Never chip or pry the ice. If ice comes back on the coil soon after, the defrost system needs repair.',
      },
    ],
  },
  {
    slug: 'ice-machine-low-production',
    title: 'Ice Machine Making Less Ice? | Restaurant Repair USA',
    description:
      'Ice machine making less ice than it used to? Check room heat, condenser airflow, the water filter, scale and the bin switch, then know when to call a tech.',
    h1: 'Ice machine production dropping, or stopped: what to check',
    card: 'Production fading? Measure it, then check room heat, the condenser, the water filter, scale and the bin switch.',
    icon: 'ice',
    intro: [
      'Ice machines rarely quit all at once. Output slips a little at a time, busy weekends cover for it, and then the bin runs dry on the night you need it most. The early signs are easy to spot once you know where to look.',
      'This guide covers how to measure the drop, the checks you can safely make yourself, and the signs that mean a technician needs to take over. Heat and hard water are behind a large share of ice machine calls in South Florida, so both get extra attention here.',
    ],
    safety:
      'Turn the machine off and unplug it, or shut it off at the breaker, before you clean a filter or touch the condenser. Stay out of the refrigeration system and never open, cut or loosen a refrigerant line. If you smell gas anywhere in the building, leave and call the gas utility or 911 from outside.',
    sections: [
      {
        heading: 'Start by measuring the drop',
        paragraphs: [
          '“It’s making less ice” is hard to act on. A number is easier. For one week, check how full the bin is at the same time each morning and write it down. If the bin was full by 10 AM a month ago and now holds only a thin layer at noon, the machine has lost real capacity. That trend is one of the most useful things you can tell a technician on the phone.',
          'Two other clues cost nothing. The first is cube quality: cubes that come out small, thin or cloudy are often the earliest warning. The second is sound. A harvest that used to drop ice in a steady, regular rhythm and now sounds slow or labored is telling you something has changed.',
        ],
      },
      {
        heading: 'Check 1: The room the machine lives in',
        paragraphs: [
          'In South Florida, the most overlooked cause of low production is the room, not the machine. Published production figures for air-cooled machines assume a cool room and cool water. A back-of-house closet in August can run in the 90s or hotter, and at that temperature a machine with nothing wrong with it can make far less ice than the spec sheet says.',
        ],
        bullets: [
          'Stand in the room for a minute. If it feels hot to you, the machine is working against that heat all day.',
          'Check the clearances on the sides, top and back. Nothing should be stacked against the machine or leaning on its grille, and the paths for air going in and coming out should be open.',
          'If the room really is hot, the fix is better ventilation, moving the machine, or talking with a technician about a remote condenser. New parts won’t solve a hot room.',
        ],
      },
      {
        heading: 'Check 2: The condenser',
        paragraphs: [
          'The condenser coil sits behind or under the machine and pulls in whatever is in the air around it: lime and sugar residue from the bar, grease, lint, fruit flies and mop spray. A coil matted with dirt cuts production and makes the compressor and fan motor run hot.',
          'With the machine off, clean only what your manual lists as owner maintenance. Many units have a slide-out air filter in front of the coil that’s meant to be rinsed. Brush the coil gently and vacuum the loose dirt. Don’t use a pressure washer, don’t bend the fins, and don’t take apart anything the manual doesn’t tell you to.',
        ],
      },
      {
        heading: 'Check 3: The water side',
        bullets: [
          'Filter age: find the date the filter was last changed, and write it on the housing if nobody knows. A worn-out filter restricts water flow and starves the machine, and local water wears filters out faster than the label suggests. Small or hollow cubes are a common sign.',
          'Scale: if your machine lets you see the evaporator plate, where the cubes form, watch it during a cycle. A white, chalky crust means mineral scale is getting in the way of freezing and releasing the ice. Scale is one of the most common reasons ice machines fail in this area, and regular cleaning prevents it.',
          'Descaling and sanitizing are two jobs: descaling dissolves mineral, and sanitizing kills slime and bacteria. They use different chemicals and are done one after the other. If your machine has never had both done properly, that alone may explain the drop.',
          'Supply valve: make sure the water shutoff feeding the machine is fully open. Valves get left partly closed after plumbing work more often than you’d expect.',
        ],
      },
      {
        heading: 'Check 4: Small things that stop production quietly',
        bullets: [
          'Bin control: a scoop, a bag or a jammed cube resting against the bin sensor or paddle tells the machine the bin is full. It stops making ice without any alarm. Clear the area around the control.',
          'Bin door: on some machines, a door that doesn’t close all the way has the same effect.',
          'Water running to the drain nonstop: if water flows to the floor drain the whole time the machine runs, a valve may be stuck open, and the water meant for ice is going down the drain.',
        ],
      },
      {
        heading: 'What a full service visit includes',
        paragraphs: [
          'A proper ice machine service is much more than a rinse. A technician descales the water system and evaporator with a cleaner that’s safe for that machine’s plating, then runs a separate sanitizing cycle. The visit also covers a new water filter, a clean condenser, a check of water pressure and the drain valve, and a full freeze and harvest cycle watched from start to finish.',
          'Last, production is compared with the machine’s rated output, adjusted for the actual temperature of your room and water. That tells you whether you have a repair problem or a machine that’s simply too small for the space it’s in.',
        ],
      },
    ],
    callWhen: [
      'The freeze cycle runs, but the evaporator plate never gets properly cold.',
      'You see frost on lines where there normally isn’t any, or you hear hissing. Anything on the refrigerant side needs a technician.',
      'Ice freezes into a solid slab and won’t release, and it keeps happening after a cleaning. Harvest valves and sensors need instruments to diagnose.',
      'The control board is flashing a code. Note the pattern or take a photo so you can describe it accurately when you call.',
      'Water is leaking onto the floor and you can’t find a simple cause.',
      'The machine trips its breaker or won’t power on.',
    ],
    service: 'ice-machine-repair',
    faqs: [
      {
        q: 'How much ice should my machine be making?',
        a: 'The rated output on the spec sheet is measured with cool air and cool water. In a hot back room the same machine will make less, even when nothing is wrong with it. A technician can compare what you’re getting with what the machine should make in your conditions and tell you whether it needs a repair or better airflow.',
      },
      {
        q: 'Can my staff descale and sanitize the ice machine?',
        a: 'Many manuals list cleaning and sanitizing as owner tasks, using the cleaner the manual names, and trained staff can follow those steps. A machine with heavy scale, or one that hasn’t been serviced in a long time, is better handled by a technician who can also check the parts that scale tends to damage.',
      },
      {
        q: 'How often should the water filter be changed?',
        a: 'Follow the date on the filter or in the manual; many are rated for about six months. Busy machines and hard water often wear them out sooner. Small or hollow cubes and slipping production are signs a filter is used up.',
      },
    ],
  },
  {
    slug: 'commercial-fryer-not-heating',
    title: 'Fryer Won’t Heat or Recovers Slowly | Restaurant Repair USA',
    description:
      'Fryer oil staying cold, or slow to come back after each basket? Owner-safe checks for the pilot, high-limit, breaker and oil, and which resets not to repeat.',
    h1: 'Commercial fryer won’t heat, or heats but recovers slowly: what to check',
    card: 'Cold oil, or slow recovery after every basket? Tell the two apart, then check the pilot, high-limit and oil.',
    icon: 'fryer',
    intro: [
      'From the line, a cold fryer and a sluggish one can seem like the same failure, but they usually have different causes. Working out which one you have comes first, and it keeps you from chasing the wrong fix in the middle of service.',
      'This guide covers what an owner or manager can safely check on gas and electric fryers, which safety controls to respect, and the points where the job belongs to a certified technician.',
    ],
    safety:
      'Fryers pair gas burners or heavy electrical loads with oil at several hundred degrees. If you smell gas, don’t relight anything or flip any switches: get everyone out and call the gas utility or 911 from outside. Turn the fryer off, shut off its power and let the oil cool before you reach anywhere near the burners or elements. Never open a gas line or fitting, and never bypass a safety control.',
    sections: [
      {
        heading: 'First, work out which problem you have',
        paragraphs: [
          'Not heating means the oil stays cold, or the burners or elements never come on at all. That usually points to the ignition system or a safety control that has shut the fryer down.',
          'Slow recovery means the fryer reaches its set temperature but sags hard after each basket and takes a long time to climb back. That usually points to calibration, poor combustion, a weak element or the oil itself.',
          'Most commercial fryers run somewhere between 325°F and 375°F, depending on the menu. Know your set point before you start comparing numbers.',
        ],
      },
      {
        heading: 'Gas fryer not heating',
        steps: [
          'Look at the pilot. If it has gone out, make a single relight attempt, following the instructions on the fryer’s data plate or door label exactly. That usually means turning the gas valve off, waiting the stated time for gas to clear, then relighting in the order listed.',
          'If the pilot lights but goes out as soon as you release the button, the thermocouple or thermopile, the part that proves a flame is present, has most likely failed. It’s an inexpensive part and a quick repair for a technician. Never wedge or tape the button down: that defeats the safety that keeps raw gas out of your kitchen.',
          'If the pilot stays lit but the burners won’t fire, make sure the thermostat is actually turned up, then check the high-limit described below.',
          'If the pilot won’t light after one careful attempt, stop there. Repeated tries fill the burner area with gas.',
        ],
      },
      {
        heading: 'The high-limit: reset it once, then respect it',
        paragraphs: [
          'Every fryer has a high-limit control, usually with a reset button somewhere on the unit. Its only job is to cut the heat before the oil gets hot enough to ignite. If a fryer suddenly quits heating during service, look at the high-limit first; a trip is a frequent cause. Here’s how to handle it:',
        ],
        bullets: [
          'One reset is a diagnostic step. If the fryer holds and runs normally, write down the date and look for a reason. Low oil is a common one, so bring the level up to the fill line.',
          'A second trip means a service call, not another reset. When it keeps tripping, either the thermostat is running the oil too hot, which is a real hazard, or the limit switch is wearing out. Both need a technician.',
          'Never tape, jumper or otherwise bypass a high-limit, even for one night. A fryer without a working high-limit is a grease fire waiting for a busy shift. If anyone offers that as a repair, find another service company.',
        ],
      },
      {
        heading: 'Electric fryer not heating',
        paragraphs: [
          'Check the breaker once. If it trips again, leave it off. When a breaker keeps tripping, the usual cause is an element that has shorted to ground. Leave both the panel and the element to a technician.',
          'Elements can also fail partway. The fryer still heats, but recovery falls apart because one of its heating circuits is out. A fryer that works, just weakly, almost always has a cause a technician can find quickly.',
        ],
      },
      {
        heading: 'Slow recovery: check the inexpensive causes first',
        bullets: [
          'The oil: old, dark oil loaded with carbon moves heat far less well than fresh oil, and a low oil level puts extra strain on the heat source. Before you blame the fryer, check whether it needs filtering and topping up, or a full change. Fresh oil fixes more sluggish fryers than any replacement part.',
          'The load: overfilled baskets and big drops of frozen product will drag down recovery on any fryer. If recovery is fine with normal loads, the answer is in how the station loads it.',
          'Thermostat accuracy: once the fryer reports it’s at temperature, put a trusted frying thermometer in the oil and check it against the dial. If food comes out pale and the oil reads well below the setting, the thermostat has drifted. Recalibration is a quick technician job, and drift can quietly hurt food quality for months before anyone notices.',
          'Flame color on gas fryers: healthy burners show a steady blue flame. Lazy, yellow or lifting flames mean the burners aren’t getting the air or gas they need, which costs you recovery every hour. That calls for burner service.',
          'Boil-out: carbon baked onto the frypot walls insulates the oil from the heat. If no one can say when the pot was last boiled out, it’s due. Follow your fryer’s boil-out instructions and the cleaner’s directions.',
        ],
      },
      {
        heading: 'What a technician checks',
        paragraphs: [
          'On a fryer call, a technician checks gas pressure against the data plate, measures thermocouple or thermopile output, calibrates the thermostat against an instrument, and confirms the high-limit trips when it should. Burners get cleaned and the flame set, and the built-in filter system gets a look if the fryer has one. Many fryer problems are fixed on the first visit.',
        ],
      },
    ],
    callWhen: [
      'You smell gas. Leave the building and call the gas utility or 911 from outside before you call anyone else.',
      'The high-limit or the breaker trips a second time.',
      'The pilot won’t stay lit when you release the button, or won’t light after one attempt.',
      'You see soot on or around the fryer, a sign that combustion is going wrong.',
      'Burner flames stay yellow, lifting or uneven.',
      'Oil is weeping or leaking from the frypot. A leaking pot usually needs replacing, and running it hot is a real risk.',
    ],
    service: 'commercial-fryer-repair',
    faqs: [
      {
        q: 'Why does my fryer pilot keep going out?',
        a: 'If the pilot lights but won’t stay lit once you let go of the button, the thermocouple or thermopile has usually failed. A pilot that goes out now and then can also be a dirty pilot or a draft. Either way it’s a quick repair, so book a visit rather than relighting it every day.',
      },
      {
        q: 'Is it safe to reset the high-limit on my fryer?',
        a: 'Once. If the fryer then runs normally, note the date and check the oil level. If it trips again, leave it off and call. A high-limit that keeps tripping is protecting you from oil that’s getting too hot, or it’s failing, and both need a technician.',
      },
      {
        q: 'How often should a fryer be boiled out?',
        a: 'Many kitchens boil out monthly, and high-volume fryers may need it more often. Your fryer’s manual and how much you fry set the right interval. Dark carbon on the pot walls and slow recovery are signs you’re overdue.',
      },
    ],
  },
  {
    slug: 'deck-oven-cold-spots-pilot-problems',
    title: 'Pizza Deck Oven Cold Spots or Pilot Won’t Stay Lit',
    description:
      'Deck oven baking unevenly, or the pilot won’t stay lit? Map the cold spots, check stones, flour dust and the door, relight once safely, then know when to call.',
    h1: 'Deck oven cold spots and pilot problems: what to check',
    card: 'Pies baking unevenly, or a pilot that won’t hold? Map the deck, check stones and doors, and relight only once.',
    icon: 'pizza',
    intro: [
      'Most deck oven complaints come down to two things: pizzas that bake unevenly across the deck, and pilots that keep going out. You can narrow down both yourself, as long as you stay away from the gas hardware.',
      'This guide shows how to map cold spots, what to look at while the oven is cold, how to handle a pilot safely, and where the work has to go to a certified technician.',
    ],
    safety:
      'Do every hands-on check with the oven off and fully cool. If you smell gas, don’t try to light anything: leave the building and call the gas utility or 911 from outside. Never loosen a gas fitting, adjust a valve or orifice, or reach inside the burner compartment. On ovens with electric controls or blowers, shut off the power before you clean around them.',
    sections: [
      {
        heading: 'Cold spots: map the deck first',
        paragraphs: [
          'Uneven baking is much easier to fix when you can show exactly where it happens. A cold-spot map takes one slow morning and saves a lot of guessing.',
        ],
        steps: [
          'Bring the oven fully up to temperature on a quiet morning.',
          'Load identical pies, matched for dough weight, toppings and bake time, at spots spread across the whole deck: both front corners, the middle and both back corners.',
          'Photograph each pie and label where it baked.',
          'Lay the photos out in the shape of the deck and look for a pattern.',
        ],
      },
      {
        heading: 'Read the pattern',
        paragraphs: [
          'Problems usually show up as a pattern, and each pattern suggests a cause. Share the map with whoever works on the oven; it shortens the diagnosis.',
        ],
        bullets: [
          'Pale front row: heat is escaping at the door.',
          'One pale corner: the burner isn’t spreading heat evenly under that spot, or a stone there is cracked.',
          'Pale everywhere, with slow recovery: a thermostat problem, or a burner starved for air or gas.',
          'Even when loaded lightly, uneven when loaded heavily: a recovery limit, not a failure.',
        ],
      },
      {
        heading: 'What you can check with the oven cold',
        bullets: [
          'Deck stones: look for cracks and heavy black carbon. A cracked stone draws heat away unevenly, and the crack often sits right under the cold spot. Carbon builds up in patches and insulates the deck where it collects. Brush and vacuum the stones on a regular schedule. Never put water on a hot stone, and never use soap on one at all.',
          'Flour around the burner air intakes: burners draw in the same flour-heavy air your staff breathes. Dust piled at the intakes starves the flame, which turns yellow and weak, and the deck bakes slowly. Once the oven is off and cold, vacuum the dust from around the burner compartment openings, but never reach inside.',
          'The door: a warped door or worn springs let heat out right where the pies sit closest to the front. If the door doesn’t close flush, or you can see light or feel hot air along the top edge while it bakes, that explains a pale front row.',
          'The load: a healthy oven can still bake unevenly if a slow-recovering deck gets a half-dozen pies at the same moment. If your map comes out even with lighter loading, the answer is how you load and pace the deck, not a repair.',
        ],
      },
      {
        heading: 'Leave these to a technician',
        paragraphs: [
          'Cleaning and adjusting burner ports, repositioning or replacing the thermostat bulb, checking gas pressure, and replacing stones on stacked ovens all need a technician with the right tools. Bring your cold-spot map to the visit.',
        ],
      },
      {
        heading: 'Handling a pilot that keeps going out',
        paragraphs: [
          'Make one relight attempt, and follow the lighting instructions on the oven’s data plate or door label to the letter. The usual order is gas valve off, wait as long as the label says so leftover gas can disperse, then light it in the listed order. That order exists for safety, so follow it once and go by what happens:',
        ],
        bullets: [
          'It lights and stays lit: make a note of it. Once a season can be a draft or the weather. If it needs relighting every week, the thermocouple is probably wearing out, so book service before it quits on a Friday night.',
          'It lights, then dies as soon as you let go of the button: that usually points to a failed thermocouple, the sensor that tells the gas valve a flame is present. It’s one of the cheapest and quickest repairs on the oven. Never prop or tape the button down; that defeats the safety device that stops raw gas from flowing into the kitchen.',
          'It won’t light, or keeps going out: stop after one careful attempt. Each extra try sends more gas into a hot oven, and that’s how flash fires happen.',
        ],
      },
      {
        heading: 'What a technician checks',
        paragraphs: [
          'A deck oven service covers the whole path the gas takes. That means cleaning the pilot orifice, replacing the thermocouple if needed, cleaning the burner ports and checking the flame pattern, verifying gas pressure against the data plate, and testing the thermostat against a probe with the bulb where it belongs. Doors, springs and stones get a look too.',
          'On stacked ovens, each deck is treated as its own oven. Top decks run hotter and tend to wear faster than the ones below them.',
        ],
      },
    ],
    callWhen: [
      'You smell gas. Don’t relight it or wait to see whether the smell fades: leave and call the gas utility or 911 from outside.',
      'The pilot won’t light after one attempt, or won’t stay lit once you release the button.',
      'The pilot needs relighting every week or more often.',
      'You see soot or black staining around the burners or on the front of the oven.',
      'Flames still look yellow, lazy or uneven after you’ve cleared flour dust from around the intakes.',
      'The fix involves gas pressure, orifices or valves in any way.',
    ],
    service: 'pizza-oven-repair',
    faqs: [
      {
        q: 'Why does one corner of my deck oven bake slower than the rest?',
        a: 'A cracked stone under that corner is a common cause, and so is a burner that isn’t spreading its flame evenly. Check the stone with the oven cold. If it looks sound, a technician can check the burner and flame pattern under that spot.',
      },
      {
        q: 'Can I clean my deck stones with water?',
        a: 'No. Water on a hot stone can crack it, and soap soaks into the stone and ends up in your crust. Brush and vacuum the stones instead, and have badly carbonized or cracked stones looked at.',
      },
      {
        q: 'Why does the top deck of my stacked oven bake differently?',
        a: 'Heat rises, so top decks usually run hotter and work harder than the ones below. Each deck generally has its own burner and controls, so each one can drift on its own. Map each deck separately and treat them as separate ovens.',
      },
    ],
  },
  {
    slug: 'dishwasher-not-sanitizing',
    title: 'Commercial Dishwasher Not Sanitizing | Restaurant Repair USA',
    description:
      'Dish machine not reaching a 180°F rinse or full sanitizer strength? Verify with temperature labels or test strips, check the usual causes and know when to call.',
    h1: 'Commercial dishwasher not sanitizing: find it before the inspector does',
    card: 'Final rinse not hot enough, or sanitizer reading low? Verify it, check the common causes, and know your backup plan.',
    icon: 'dish',
    intro: [
      'When a dish machine stops sanitizing, the risk isn’t only a repair bill. It’s a failed inspection and plates going back to guests that aren’t truly clean. The gauge on the front may still look normal, so the first job is to prove what’s actually happening inside.',
      'This guide shows how to verify sanitizing the way an inspector would, the checks you can safely make on high-temperature and chemical machines, and what to do with dishes in the meantime.',
    ],
    safety:
      'Turn the machine off and shut off its power before you reach into the tank or remove the wash arms. Wear gloves and eye protection around detergent and sanitizer, and never mix chemicals. Don’t open electrical panels or the booster heater. If your booster runs on gas and you smell gas, leave the building and call the gas utility or 911 from outside.',
    sections: [
      {
        heading: 'Verify it, don’t trust the gauge',
        paragraphs: [
          'The gauges on a dish machine tell you what the machine thinks is happening. Inspectors bring their own proof, and that proof is inexpensive enough to use every day.',
        ],
        bullets: [
          'High-temperature machines: send an irreversible temperature label or a maximum-registering thermometer through a full cycle on a real plate. Most of these machines need a 180°F final rinse at the manifold, which brings the dish surface to at least 160°F. If the gauge says 180°F and the label doesn’t change, either the gauge is wrong or the rinse isn’t really getting hot.',
          'Chemical machines: test the final rinse every shift with test strips made for your sanitizer, and compare the reading with the range on the sanitizer’s label. The strip either shows the right concentration or it doesn’t.',
          'Not sure which kind you have? A high-temperature machine has a booster heater and lets out a cloud of steam when the door opens. A chemical machine draws sanitizer through tubing from jugs set beside or under it. The rest of this guide depends on which one is in your dish room.',
        ],
      },
      {
        heading: 'High-temperature machines: follow the hot water',
        paragraphs: [
          'A hot final rinse depends on a chain of hot water, and any link in it can break.',
        ],
        bullets: [
          'Booster heater: confirm its power light is lit and its breaker is still on. Reset the breaker once. If it trips again, a heating element is probably failing, so stop and call. Don’t open the panel.',
          'Incoming hot water: the booster only adds the last stretch of heat and relies on the building’s water heater for the rest. If your sinks take a long time to run hot, the water heater may be the real problem, and no dish machine part will fix it.',
          'Cut-short cycles: in a rush, crews open doors early or skip ahead, and a shortened cycle never reaches full rinse temperature. If a label passes on an uninterrupted cycle but fails in the middle of service, the machine is fine and the habits need work.',
          'Scale: hard local water coats rinse nozzles and heating elements with mineral. Coated nozzles throw a weak spray, and coated elements take longer to heat. If nobody has a deliming date on the calendar, assume it’s past due. Delime following your chemical supplier’s directions.',
        ],
      },
      {
        heading: 'Chemical machines: follow the sanitizer',
        bullets: [
          'The jug: make sure it isn’t empty, nearly empty or crusted around the pickup tube. It’s the cheapest thing to rule out.',
          'Pickup tube and prime: a kinked tube, a clogged strainer on the pickup or a pump that lost its prime after a jug change will send mostly plain water through the machine. Re-prime following the machine’s instructions. A pump that keeps losing its prime is wearing out.',
          'Concentration: if strips read low with a full jug and a primed pump, the dosing pump needs adjustment by a technician or your chemical supplier.',
          'Water temperature: chemical machines still have minimum wash and rinse temperatures, listed on the data plate. Sanitizer works poorly in water that’s too cool, so the right concentration at the wrong temperature can still fail.',
        ],
      },
      {
        heading: 'Both kinds: the mechanical suspects',
        bullets: [
          'Wash and rinse arms: take off the end caps and clear the jets as your manual describes. It takes about five minutes and fixes a surprising number of dishes-coming-out-dirty complaints.',
          'Chemical dosing: your chemical supplier usually services the dispensing equipment, not the machine itself. If the same fault gets reset at every chemical visit, it’s really a repair, and it needs a technician.',
          'Curtains and gaskets: missing curtains on a conveyor machine, or worn gaskets on a door-type machine, let rinse water spray where it shouldn’t instead of over the dishes.',
        ],
      },
      {
        heading: 'Until it’s fixed: use the three-compartment sink',
        paragraphs: [
          'Until labels or strips show the machine is sanitizing again, switch to the three-compartment sink. Wash, then rinse, then sanitize, and let everything air-dry, using the concentrations and contact times on your sink chart and the sanitizer label. It’s slow, and on a busy night it’s painful, but it keeps unsanitized plates off your tables.',
          'Tell the crew plainly why you’re doing it, keep it running for as long as it takes, and get the machine repaired quickly.',
        ],
      },
      {
        heading: 'What a technician does on arrival',
        paragraphs: [
          'A technician verifies temperatures and concentrations with instruments, tests the booster’s elements and thermostat, checks fill and rinse pressure, and delimes the machine if scale is the cause. The results get written down, so you have a record to show an inspector.',
        ],
      },
    ],
    callWhen: [
      'The booster heater’s breaker trips again after one reset, or anything electrical is involved.',
      'The machine won’t fill, won’t drain, or the wash pump isn’t moving water the way it should.',
      'The sanitizer pump won’t hold its prime.',
      'Water is leaking from the machine onto the floor.',
      'You’ve worked through the checks and the rinse temperature or sanitizer reading still won’t pass.',
    ],
    service: 'commercial-dishwasher-repair',
    faqs: [
      {
        q: 'What temperature should a high-temp dish machine reach?',
        a: 'Most high-temperature machines need a 180°F final rinse at the manifold, which gets the surface of the dishes to 160°F. Your machine’s data plate lists its exact requirements. Verify with temperature labels on a real plate rather than relying on the gauge.',
      },
      {
        q: 'How often should I test sanitizer on a chemical dish machine?',
        a: 'At least once a shift, and any time you change the sanitizer jug. Use strips made for your sanitizer and compare the result with the range on its label. Log the readings so you can show them to an inspector.',
      },
      {
        q: 'Can my chemical supplier fix the dish machine?',
        a: 'Your supplier can service the dispensers and adjust chemical dosing. Pumps, heaters, valves and controls on the machine itself need a dishwasher technician.',
      },
    ],
  },
  {
    slug: 'espresso-machine-pressure-steam-loss',
    title: 'Espresso Pressure or Steam Dropping? Safe Checks',
    description:
      'Shots running fast or steam getting weaker? Checks a barista can safely make on grind, dose, gaskets, screens and steam tips, and when to call a technician.',
    h1: 'Weak shots or weak steam: espresso machine checks for baristas',
    card: 'Weak shots or weak steam? Rule out grind, dose, screens and clogged tips before you call. Never open the boiler.',
    icon: 'espresso',
    intro: [
      'For a café, a down espresso machine takes your most popular drinks off the menu. Before you assume the worst, know that many calls about a machine that seems to be failing turn out to be a grind setting, a clogged screen or a blocked steam tip.',
      'Below are the outside-the-machine checks any barista can handle, and the clear lines where the boilers and electrical parts belong to a technician.',
    ],
    safety:
      'An espresso machine holds pressurized boilers far hotter than scalding. None of these checks require opening it. Leave the panels on and the boilers sealed. Switch the machine off and unplug it, or shut it off at the breaker, before any cleaning beyond your daily routine. Never open water, gas or electrical connections. If you smell gas anywhere in the building, leave and call the gas utility or 911 from outside.',
    sections: [
      {
        heading: 'Know your normal numbers',
        paragraphs: [
          'Most commercial machines have two gauges: one for pump or brew pressure, and one for steam boiler pressure. On a day when everything is working well, take a photo of both and tape it inside a cabinet. “The gauge looks different than usual” is a useful clue, but only if someone knows what usual looks like.',
          'On most commercial machines, the brew gauge should read close to 9 bar while a shot is pulling.',
        ],
      },
      {
        heading: 'Weak brew pressure: check your own work first',
        bullets: [
          'Grind and dose: a grind that’s too coarse or a dose that’s too light lets water pour through the coffee too easily. Shots come out quick and sour, and the gauge stays low, which looks exactly like a pressure problem. Pull a shot with a recipe you trust: fresh beans, a weighed dose and the grind setting that worked yesterday. If that shot behaves, the pump was never the problem. South Florida humidity alone can shift how a grinder behaves, so expect to re-dial often.',
          'One group or all of them: if only one group is weak, look at that group’s path, meaning its gasket, shower screen or a clogged jet. If every group is weak at once, the cause is inside the machine, such as the pump or the pressure controls, and that needs a technician.',
          'Clean the group: run a backflush using a blind basket and the cleaner named in your machine’s routine. If your shower screens are meant to come off for cleaning, remove and clean them. A screen caked with coffee can mimic many of the faults in this guide.',
          'Group gaskets: if the portafilter handle has to swing further and further past 90 degrees to lock, or water seeps around the basket rim during a shot, the group gaskets are worn. Replacing them is quick routine service, and putting it off costs you shot quality every day.',
        ],
      },
      {
        heading: 'Weak steam: start with the tip',
        bullets: [
          'Steam tip: dried milk gradually narrows the holes in the tip, and steam fades over a few weeks even with a healthy boiler. After purging the wand, remove the tip, soak it and clear each hole the way your cleaning routine describes. The difference is often immediate.',
          'Steam boiler gauge: compare it with your good-day photo. Normal pressure with weak steam points to the tip or the wand. Low pressure points to the heating element, the pressure control or scale, all of which need a technician.',
          'Leaking wand valve: steam hissing from the wand with the valve closed means a worn valve. Book the repair before it burns someone during a rush.',
          'Slow fade over months: in hard local water, steam that weakens gradually on a machine without proper water treatment is usually scale building up inside the boiler. If there’s no real filtration in front of your machine, that is the most likely answer.',
        ],
      },
      {
        heading: 'Why descaling is a technician’s job',
        paragraphs: [
          'This surprises a lot of owners. Running a home-style descaling product through a commercial machine can break scale loose all at once and send it into valves and the tiny flow restrictors that meter water to each group. One afternoon of that can do more harm than a year of the scale sitting where it was.',
          'A technician descales in a controlled way, checks where the loosened mineral ends up, and inspects the boiler and its fittings while it’s open. Then the water treatment gets fixed so the scale doesn’t come back as fast.',
        ],
      },
      {
        heading: 'What a technician checks',
        paragraphs: [
          'A technician measures pressure at the pump and at each group, tests the pressure control and heating element, rebuilds the groups with new gaskets and screens, and assesses how much scale is inside. The water treatment gets checked on every visit, because water quality does more than anything else to decide how long the machine lasts.',
          'When you call, say whether the problem affects one group or all of them, and what the gauges read compared with your good-day photo. That helps the technician arrive with the right parts.',
        ],
      },
    ],
    callWhen: [
      'The breaker trips, you smell something burning, or the heating element cycles on and off oddly.',
      'Boiler pressure reads low on the gauge, or it climbs and drops in waves. Turn the machine off and call.',
      'Water pools on top of the machine, which often means a leaking vacuum breaker.',
      'Every group is weak at once, even with a recipe you know works.',
      'The steam wand hisses with the valve closed.',
      'Steam has faded over months and the machine hasn’t been descaled or had its water treatment checked.',
    ],
    service: 'espresso-machine-repair',
    faqs: [
      {
        q: 'What brew pressure should my espresso machine show?',
        a: 'Around 9 bar during a shot on most commercial machines. The more useful number is your own machine’s normal reading, so photograph the gauges on a good day and compare against that.',
      },
      {
        q: 'Can I descale my commercial espresso machine myself?',
        a: 'It’s better not to. Loosened scale can lodge in valves and small passages and cause new problems. A technician can descale in a controlled way and check your water treatment so the scale builds up more slowly.',
      },
      {
        q: 'Why is my steam wand weaker than it used to be?',
        a: 'Most often the tip is partly clogged with milk residue. Purge the wand, then remove, soak and clear the tip. If the steam boiler gauge also reads low, the problem is inside the machine and needs a technician.',
      },
    ],
  },
];
