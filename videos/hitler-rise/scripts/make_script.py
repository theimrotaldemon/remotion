# Writes script.json. Each chapter has scenes; each scene is drawn by one component in src/scenes/.
# A line is [text, pause_seconds] or [text, pause, {"speed":..}].
# A cautionary history video: how Hitler rose to power and what his life and war teach us to recognize and resist.
# Facts checked against standard histories (dates, vote shares, death tolls); see README.md.
import json, os

S = lambda scene, *lines: {"scene": scene, "lines": [
    {"t": l[0], "pause": round(l[1] * 0.8, 2), **(l[2] if len(l) > 2 else {})} for l in lines]}

chapters = [
 {"id": "open", "label": None, "scenes": [
  S("Vienna",
    ["In 1907, a young man in Vienna applied to art school, and was rejected. The next year, he was turned away again.", 0.6],
    ["He drifted, sold small paintings to get by, and blamed everyone but himself.", 0.6],
    ["About thirty years later, that same man started a war that cost tens of millions of lives.", 0.9]),
  S("Why",
    ["His name was Adolf Hitler. This video doesn't admire him. It's a warning.", 0.5],
    ["It's about how a whole country let it happen, so we can spot the signs.", 0.5],
    ["Here are seven lessons from his life, and the war he started.", 1.1]),
 ]},
 {"id": "p1", "label": ["Lesson 1", "Bitterness is dangerous fuel"], "scenes": [
  S("Trenches",
    ["Hitler fought as a soldier in the First World War. When Germany lost in 1918, he refused to accept it.", 0.5],
    ["He spread a lie: that the army was never really beaten, but stabbed in the back by traitors at home.", 0.5],
    ["It was false. But it gave angry people someone to blame.", 0.5],
    ["A life built on blaming others never heals. It just keeps looking for targets.", 1.1]),
 ]},
 {"id": "p2", "label": ["Lesson 2", "Fear makes simple answers sound smart"], "scenes": [
  S("Inflation",
    ["Then came the chaos. In 1923, German money became almost worthless. A loaf of bread cost billions of marks.", 0.5],
    ["In 1929, the Great Depression hit. By 1932, about six million Germans were out of work.", 0.6]),
  S("Votes",
    ["In 1928, Hitler's party won less than three percent of the vote. In 1932, it won thirty seven percent.", 0.6],
    ["Frightened people don't want complicated truths. They want an enemy, and a promise.", 0.5],
    ["So when times are hard, be most careful of anyone who sells you both.", 1.1]),
 ]},
 {"id": "p3", "label": ["Lesson 3", "It always starts with words"], "scenes": [
  S("Staircase",
    ["Hitler blamed Germany's Jewish community, less than one percent of the population, for almost everything.", 0.5],
    ["First came the words. Then boycotts of Jewish shops. Then laws stripping Jews of their citizenship.", 0.5],
    ["Then in 1938, a night of terror, when synagogues burned.", 0.5],
    ["And finally, the Holocaust. Six million Jews were murdered, along with millions of others.", 0.9],
    ["Every step made the next one feel normal. Never shrug off words that make people less than human.", 1.1]),
 ]},
 {"id": "p4", "label": ["Lesson 4", "Whoever controls the message controls the people"], "scenes": [
  S("Radio",
    ["In power, Hitler created a Ministry of Propaganda, run by Joseph Goebbels.", 0.4],
    ["Newspapers and radio were taken over. Cheap radios carried the same message into nearly every home.", 0.5],
    ["The same slogans were repeated until no one questioned them.", 0.6],
    ["When a message makes you furious at a whole group, slow down, and check the source.", 1.1]),
 ]},
 {"id": "p5", "label": ["Lesson 5", "Freedom can be lost legally"], "scenes": [
  S("Dominoes",
    ["In January 1933, Hitler was legally appointed Chancellor, by men who thought they could control him.", 0.6],
    ["A month later, the parliament building burned, and he used the fire to suspend basic freedoms.", 0.5],
    ["Then parliament voted to let him make laws alone. By summer, every other party was banned.", 0.5],
    ["In under two years, democracy was gone.", 0.5],
    ["Rights rarely vanish overnight. They're given away, one emergency at a time.", 1.1]),
 ]},
 {"id": "p6", "label": ["Lesson 6", "Silence is a choice"], "scenes": [
  S("Bystanders",
    ["Most Germans weren't fanatics. Many just looked away, because silence was easier.", 0.5],
    ["A pastor named Martin Niemoller later wrote, First they came for the communists, and I did not speak out.", 0.5],
    ["And it ends, Then they came for me, and there was no one left to speak for me.", 1.0, {"speed": 0.85}]),
  S("WhiteRose",
    ["But some did speak. Students called the White Rose secretly printed leaflets against the regime.", 0.5],
    ["In 1943, Sophie Scholl was caught and executed. She was twenty one.", 0.7],
    ["Courage early is small. Wait too long, and it costs everything.", 1.1]),
 ]},
 {"id": "p7", "label": ["Lesson 7", "Power without limits destroys itself"], "scenes": [
  S("War",
    ["In 1939, Hitler invaded Poland, and the Second World War began.", 0.5],
    ["Early victories made him think he couldn't be wrong. He overruled his generals, and invaded the Soviet Union.", 0.5],
    ["At Stalingrad, he forbade his trapped army to retreat. Hundreds of thousands were killed or captured.", 0.8]),
  S("Bunker",
    ["To the end, he blamed everyone else. In April 1945, he took his own life, as Berlin lay in ruins.", 0.5],
    ["The war he started killed an estimated seventy to eighty five million people.", 0.7],
    ["A leader no one dares to correct takes everyone down with him.", 1.1]),
 ]},
 {"id": "close", "label": None, "scenes": [
  S("Signs",
    ["History doesn't repeat exactly. But the warning signs do.", 0.5],
    ["Blame. Fear. Hateful words. Propaganda. Rights lost to emergencies. Silence.", 0.8]),
  S("Ending",
    ["Never again isn't just a promise about the past.", 0.5],
    ["It's a habit.", 0.5, {"speed": 0.84}],
    ["Notice. Question. And speak up, while it's still easy.", 2.0, {"speed": 0.82}]),
 ]},
]

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump({"title": "7 Lessons From Hitler's Life and War (History's Darkest Warning)", "voice": "am_michael", "chapters": chapters},
          open(f"{root}/script.json", "w"), indent=1)
print(sum(len(l["t"].split()) for c in chapters for s in c["scenes"] for l in s["lines"]), "words")
