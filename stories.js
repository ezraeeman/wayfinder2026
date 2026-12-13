const summaries=[
"Denmark’s public broadcaster DR wants to reach more viewers on global platforms. Its strategy for 2030 also calls for less reliance on foreign companies to run its digital services.",
"OpenAI plans to test ads in ChatGPT. When people use the same conversation to weigh up their options and make a purchase, how will they know if an advertiser has influenced the advice?",
"YouTube can suggest video ideas based on what a creator’s audience watches and help produce the clips. Viewers can even buy the products featured in a video without leaving YouTube.",
"Google opened up Genie 3 to US users, who could describe a place or supply a picture and then explore the world the model created as they moved through it.",
"Would three cents per citation make up for the income a publisher loses when readers stop clicking through? A simulation compares nine ways AI companies could pay for journalism.",
"Google’s preview of WebMCP shows how a publisher could tell an AI assistant exactly how to sign a reader in or take out a subscription on their behalf.",
"Building a flood map after Hurricane Sandy took weeks of reporting and coding. With simulated data, Gemini produced a working prototype in under an hour. Obtaining and checking the real figures was another matter.",
"The US government’s dispute with Anthropic over who could set limits on the use of its models left federal agencies facing an order to stop using the company’s tools.",
"Mediahuis was working on automating routine reporting, while Schibsted was already using several AI agents to answer questions that required data from different parts of the company.",
"Counting questions people ask chatbots alongside traditional searches suggests that search activity is growing. At the same time, a group of 64 websites reported a 42% drop in organic search clicks.",
"Anthropic used AI to interview more than 81,000 Claude users in 70 languages. Each interview could follow up on what the person had just said, an approach newsrooms could try with readers.",
"In a Wharton study, people who accepted incorrect AI advice sometimes did worse than people working unaided. That makes it harder for newsrooms to rely on a final human check to catch errors.",
"Six weeks into its advertising trial, OpenAI reported that ads reached fewer than one in five free ChatGPT users in the US. Even that limited audience put annualised ad revenue at $100 million.",
"A European Commission study looks at why platforms that reward engagement tend to promote stories that provoke anger or play up conflict, and how AI makes those stories cheaper to produce.",
"Click anywhere in Flipbook and it generates a new view on the spot. The demo shows how readers could explore a story for themselves, although some of what they see may be invented.",
"Viewers can now find programmes from France’s M6 through ChatGPT, while Spotify listeners can ask Claude for recommendations based on their accounts. That gives both assistants a say in what people watch or listen to next.",
"Anthropic’s Dreams revisits an agent’s notes and earlier conversations overnight. A newsroom using a similar system would need to make sure it remembered corrections as well as the original reporting.",
"Companies are building ways for agents to book appointments and make purchases, but in a test of 153 tasks across 144 websites, even the best model completed only a third.",
"Google now lets publishers opt out of AI Overviews while remaining in regular search results. The risk is that their reporting disappears from the part of the page many people read first.",
"Three days after Anthropic released two new models, the US government ordered the company to restrict access for non-Americans. A newsroom’s choice of AI tools could now depend on decisions taken in Washington.",
"People who use chatbots for news are more likely to trust their answers than the population as a whole. When accuracy matters, readers also take into account who did the reporting.",
"With Amazon’s new Alexa+ ads, a listener can ask about an offer and place an order in the same conversation. A publisher could sell a subscription this way without the reader visiting its website.",
"Reach reported that Google sent it 55% fewer visits in the first half of 2026 than a year earlier. Page views fell 40% and the publisher halved its interim dividend.",
"Snap stopped paying creators for fully AI-generated videos, while Spotify began identifying accounts that publish only AI-generated music. How something was made now affects whether some creators get paid.",
"Runway’s Solaris builds an interface as someone uses it. If publishers start generating stories in the same way, editors may never see the exact version a reader gets.",
"An analysis of 30 million sources found that AI tools cited Reddit more than any other site. The replies often contain first-hand accounts, corrections and exceptions that articles leave out.",
"Mark Zuckerberg argued that AI companies should take responsibility for their own agents. Nvidia’s Jensen Huang urged lawmakers to regulate the products people use rather than the technology behind them.",
"Meta introduced Muse as a friendly character that could carry out tasks on someone’s behalf. Its longer-term appeal will depend on how often people find it useful enough to hand over a job.",
"Alongside its personal assistants, OpenAI announced ways to use a ChatGPT account to identify yourself and connect other services. That would give people fewer reasons to leave ChatGPT to get things done.",
"The Personal Agent Protocol helps an assistant act with a user’s permission. Publishers backing SPUR also want to know when that assistant uses their reporting.",
"After publishers challenged the wording of Meta’s new commercial terms, the company revised the text and postponed the change. It disputed claims that the terms gave it broad new rights to use journalism for AI.",
"Weekly AI use rose from 34% to 51% in a year, but only 12% of those surveyed by the Reuters Institute felt comfortable with news produced entirely by AI.",
"While publishers were looking for ways to keep their work out of AI training, Time was testing ads in a version of its articles that only AI agents would read.",
"When an AI agent keeps working after a reporter logs off, the cost can keep rising too. That makes it harder for publishers used to budgeting for a fixed number of software licences to forecast spending.",
"The morning paper and the car radio gave news a regular place in people’s routines. As assistants move onto phone lock screens, publishers are trying to work out where news fits into the day.",
"AI can turn a story into several versions in minutes, but an editor still has to check them. Handing those tasks to AI also takes away some of the work that taught junior reporters how to edit.",
"Apple plans to pay publishers for news used in Siri’s answers. Meanwhile, the publishers behind SPUR are still asking other platforms to respect their decision to block AI agents.",
"The final edition looks back at a year in which AI use grew faster than trust. It also asks what happens to media brands if assistants choose news sources the way they choose products when shopping."
];
const types=['Trend','Unexpected signal','Deeper pattern'], plurals=['Trends','Unexpected signals','Deeper patterns'];
const colours=['#ff713b','#38efb0','#a4afff'];
const threads=[
{
  "title": "Fewer Search Visits",
  "type": 0,
  "tag": "search discovery traffic referrals google zero clicks publisher licensing publisher economics search after search",
  "at": [
    0.133,
    0.43
  ],
  "line": 59,
  "lead": "People were searching for information more often in 2026, but many publishers were getting fewer visits from search engines.",
  "body": "In March, two reports appeared to contradict each other. Graphite estimated that search activity had grown by 26% when it included the questions people were asking AI tools. Yet Define Media Group saw organic search clicks fall by 42% across the 64 sites it tracked as Google expanded AI Overviews.",
  "point": "The difference is easier to understand if you look at what happens when someone searches for a news story. Google can draw on several articles to explain what happened, and the reader can ask a follow-up question on the same page. The reader has now made two searches, but neither has brought them to the websites that did the reporting.",
  "refs": [
    154,
    159,
    168,
    172,
    187
  ],
  "related": [
    4,
    9
  ],
  "closing": "By the summer, Reach was reporting that Google had sent it 55% fewer visits in the first half of the year than in the same period in 2025. And in December, Google reported that the number of follow-up questions in AI Mode had doubled."
},
{
  "title": "Agents Book and Buy",
  "type": 0,
  "tag": "webmcp assistants agents delegation action commerce mediahuis newsroom schibsted coding software personal ai the agentic web",
  "at": [
    0.237,
    0.23
  ],
  "line": 66,
  "lead": "By November, people in the UK could ask Meta’s Muse to find and book a train or a flight. They still had to approve the purchase, but the assistant could do much of the work they would normally do on a booking site.",
  "body": "Earlier in the year, even working out which button to press could be a problem for an AI agent. Google’s February preview of WebMCP offered a way round that. A website could tell an agent directly which tasks it could carry out and what information it needed from the customer.",
  "point": "There was still quite a gap between what companies were demonstrating and what worked across the web. In May, researchers tested agents on 153 tasks across 144 websites, including booking appointments and completing purchases. Even the best model managed only a third of them.",
  "refs": [
    155,
    158,
    167,
    177,
    178,
    179,
    185,
    187
  ],
  "related": [
    3,
    11
  ],
  "closing": "Publishers have their own version of the booking problem. Can a subscriber send an assistant to read an article behind a paywall? In December, Florent Daudens set out to measure how far agents could get, from signing up for an account to opening the story."
},
{
  "title": "Real-Time Generation",
  "type": 0,
  "tag": "video world models generative interaction live production interfaces publishing journalism content coding creative tools newsroom real-time creation",
  "at": [
    0.29,
    0.775
  ],
  "line": 46,
  "lead": "In April, a demo called Flipbook gave a glimpse of what browsing could look like if a website generated each page as you clicked through it. By September, Runway was doing something similar with an interface that it built frame by frame as people used it.",
  "body": "There’s an important difference between using AI to make an interactive story more quickly and letting it generate parts of the story while someone is reading it. A flood map featured in February’s Wayfinder illustrates why.",
  "point": "Working with simulated data, Ezra Eeman was able to recreate a version of a map he’d spent weeks building with a developer after Hurricane Sandy. The prototype took less than an hour, but an editor could still go through it before publication, check the figures and ask what the map actually showed.",
  "refs": [
    153,
    156,
    164,
    174
  ],
  "related": [
    6,
    8
  ],
  "closing": "If the map generates a new view each time a reader asks about their street, the first person to spot a mistake might be the person who lives there. The newsroom would have to decide in advance which figures the map could use and how to handle gaps in the data."
},
{
  "title": "Portable AI Memory",
  "type": 1,
  "tag": "memory dreams personalization agents context corrections backstage sleeping anthropic machines that dream",
  "at": [
    0.411,
    0.54
  ],
  "line": 57,
  "lead": "By the end of 2026, AI companies were working on ways for people to take what one assistant had learned about them to another. That could save users quite a bit of repetition, but it could also make mistakes harder to correct.",
  "body": "Back in May, Anthropic introduced a feature called Dreams. It went through an agent’s notes and earlier conversations overnight to reorganise what the agent remembered. By November, some personal assistants also let users edit those memories themselves.",
  "point": "In December, OpenAI, Microsoft, Nvidia and Notion pledged to make it easier to carry information from one agent to another. For a reporter following a story over several months, that could mean switching tools without having to explain the background all over again.",
  "refs": [
    166,
    177,
    184,
    187
  ],
  "related": [
    1,
    6
  ],
  "closing": "It also raises a fairly practical question for newsrooms. If a reporter corrects a figure in a published story, what happens to the earlier figure in the assistant’s notes? Unless the assistant checks the source again, it could carry the mistake into the next briefing and, eventually, into another tool."
},
{
  "title": "Ads for AI Agents",
  "type": 1,
  "tag": "ads sponsored advertising search chatgpt commerce bots time invisible web agentic business model revenues ads for machines",
  "at": [
    0.551,
    0.275
  ],
  "line": 74,
  "lead": "When OpenAI announced plans to test ads in ChatGPT in January, much of the discussion was about how people would tell a paid recommendation from an independent one. By the summer, some publishers were experimenting with ads that people wouldn’t see at all.",
  "body": "Time was testing a version of its articles that included sponsored information specifically for AI agents. Someone reading the same article on the website wouldn’t see the extra material, but an assistant consulting the page could pick it up when preparing an answer.",
  "point": "That matters because people are starting to ask assistants to compare products and, in some cases, to buy them. In June, Amazon announced a format for Alexa+ that would let someone respond to an ad and place an order in the same conversation.",
  "refs": [
    151,
    162,
    171,
    182
  ],
  "related": [
    0,
    11
  ],
  "closing": "Time labelled the sponsored material in the version it supplied to agents. What’s less clear is whether someone asking an assistant for a recommendation would hear that qualification when the assistant explained its choice."
},
{
  "title": "Comments as Sources",
  "type": 1,
  "tag": "comments reddit community audience listening news sources trust experience interviews real people feedback the second internet",
  "at": [
    0.607,
    0.735
  ],
  "line": 50,
  "lead": "Many publishers closed their comment sections because moderating them was expensive and much of the discussion had moved to social media anyway. In 2026, some of the conversations taking place elsewhere became a valuable source of information for AI search tools.",
  "body": "In September, an analysis by Peec AI of 30 million sources found that AI tools cited Reddit more often than any other website. Part of the appeal is the sort of detail that rarely makes it into an article.",
  "point": "A story about changes to a rail service, for example, might tell passengers which trains they can take instead. Someone who tried the alternative route that morning can tell them whether there’s actually enough time to make the connection.",
  "refs": [
    160,
    175,
    184
  ],
  "related": [
    6,
    0
  ],
  "closing": "Back in March, Wayfinder explored how newsrooms might use AI to interview thousands of readers. For publishers that still have an active comment section, some of the most useful leads may be sitting under their own stories, waiting for a reporter to follow up."
},
{
  "title": "Use Outpaces Trust",
  "type": 2,
  "tag": "human journalism proof of human cognitive surrender news audiences adoption trust credibility transparency authenticity disinformation the trust gap",
  "at": [
    0.729,
    0.415
  ],
  "line": 59,
  "lead": "People became much more comfortable asking AI for information in 2026. They were still considerably less comfortable with the idea of AI producing their news.",
  "body": "The Reuters Institute’s November report found that 51% of those surveyed used AI tools every week, up from 34% a year earlier. Asked why they used AI to find information, 64% said it was quicker and easier than searching themselves. Only 21% said they got more reliable information that way.",
  "point": "When the researchers asked how people felt about different ways of producing news, around two-thirds were comfortable with news produced entirely by journalists, but only 12% felt the same about news produced entirely by AI. That gap had barely changed as use of AI grew.",
  "refs": [
    161,
    163,
    170,
    173,
    181,
    187
  ],
  "related": [
    5,
    10
  ],
  "closing": "A reader asking a chatbot to explain an election result may be perfectly happy with the summary precisely because they expect journalists to have checked the count. It would be a stretch to take the popularity of that summary as a sign that the reader would be equally happy to leave the reporting to the chatbot."
},
{
  "title": "Platform Dependence",
  "type": 2,
  "tag": "power dependence sovereignty europe publishers licensing rights meta platforms google distribution youtube terms regulation access contracts risks llms borrowed ground",
  "at": [
    0.866,
    0.19
  ],
  "line": 61,
  "lead": "In January, Danish public broadcaster DR set out two ambitions for 2030. It wanted to reach more people on global platforms while reducing its dependence on foreign technology companies.",
  "body": "For a broadcaster trying to reach people who rarely open its app, putting programmes where those audiences already spend time makes sense. In May, France’s M6 made its entire streaming catalogue searchable through ChatGPT. Viewers could now get a recommendation for an M6 programme without first deciding to go to M6.",
  "point": "The difficulty comes when a platform changes the terms of the relationship. In October, publishers objected to language in Meta’s commercial terms that they feared would give the company broader rights to use their work for AI. Meta disputed that interpretation but revised the wording and postponed the change.",
  "refs": [
    150,
    152,
    157,
    165,
    169,
    176,
    180,
    186
  ],
  "related": [
    0,
    9
  ],
  "closing": "As Rasmus Kleis Nielsen pointed out in the December edition, public broadcasters and the platforms they rely on often have very different priorities. A broadcaster with a duty to reach everyone can hardly walk away from a platform if that means losing touch with part of the public. That also weakens its hand when the terms change."
},
{
  "title": "Pressure on Editors",
  "type": 2,
  "tag": "costs budget ROI productivity decisions spending investment newsroom production workflow speed timing institutions capacity strategy token costs the next bottleneck",
  "at": [
    0.87,
    0.685
  ],
  "line": 52,
  "lead": "A reporter can now turn one article into a video script, a translation and five alternative headlines in a few minutes. The time it takes an editor to decide which versions are worth publishing and check them for mistakes hasn’t necessarily changed.",
  "body": "That helps explain why some of the time savings reported by individual teams can be hard to find elsewhere in the organisation. In a November survey by Atlassian, 80% of the 1,000 people working in product development said AI helped them deliver work faster, but nearly 70% said decisions still took just as long.",
  "point": "Anthropic found something similar in software teams. Developers could write code more quickly, which in some cases left the people responsible for reviewing it with more work than before.",
  "refs": [
    156,
    158,
    183,
    185,
    186
  ],
  "related": [
    2,
    10
  ],
  "closing": "In a newsroom, a lot depends on what happens to the time a reporter saves. If it goes into producing more versions of the same story, the editor may end up with a longer queue and readers may still have to wait just as long for the first version to appear."
},
{
  "title": "Pay per Use",
  "type": 0,
  "tag": "Siri Apple SPUR usage licensing payments reporting publisher pay revenue access blocks attribution pay per use",
  "at": [
    0.106,
    0.71
  ],
  "line": 42,
  "lead": "Towards the end of the year, some AI companies began moving away from paying publishers a fixed sum for access to their journalism. Under Apple’s plans for Siri, for example, payments would reportedly depend on how often a publisher’s work featured in an answer.",
  "body": "In February, Wayfinder had compared nine possible ways for AI companies to pay for news. One example put the fee at three cents per citation. Whether that would make up for the advertising income lost when a reader stopped visiting the site depended on how often the publisher got cited.",
  "point": "By October, more than 40 publishers and industry organisations had joined SPUR, which proposed a way for AI companies to report how they used journalism. A link in an answer only tells a publisher part of the story. An assistant can also draw on an article without citing it.",
  "refs": [
    154,
    179,
    185,
    186,
    187
  ],
  "related": [
    0,
    7
  ],
  "closing": "As more deals tie payments to usage, publishers have a financial interest in agreeing exactly what counts. A fee for every article an assistant consults could produce a very different monthly payment from a fee for every article it names in the answer."
},
{
  "title": "Shrinking Training Ground",
  "type": 1,
  "tag": "apprenticeship judgement training skills newsroom editor beginners juniors reporters career entry level tasks learning who trains juniors editor training early career learning on the job",
  "at": [
    0.443,
    0.813
  ],
  "line": 36,
  "lead": "As more newsrooms start using AI, there’s less work to go around for junior reporters. A lot of the tasks that were traditionally handed down to them, from rewriting agency copy to transcribing interviews and producing shorter versions of stories, can now be done in a matter of seconds.",
  "body": "The problem is that these relatively simple assignments were also an important part of how journalists learned their craft. Having to cut an 800-word agency story down to 200 words, for example, forces you to make a whole series of editorial decisions. And having an experienced editor go over those decisions with you is how you gradually develop a sense of what makes a good story.",
  "point": "Throughout 2026, much of the discussion about the future of journalism has centred on the importance of human oversight. By December, Norwegian publisher VG was already using AI on more than 200 stories a day, but a human was still checking every single one.",
  "refs": [
    161,
    185,
    186
  ],
  "related": [
    8,
    6
  ],
  "closing": "What’s received far less attention is where the next generation of journalists will acquire the experience needed to do that checking. As newsrooms rethink how they produce journalism, they may also have to rethink how they train journalists."
},
{
  "title": "Price Before Brand",
  "type": 2,
  "tag": "shopping brands reviews recommendations price consumer Dan Frommer purchase decisions loyalty zero click agents distinctive journalism the brand blind spot",
  "at": [
    0.748,
    0.843
  ],
  "line": 36,
  "lead": "People who ask an AI assistant to do their shopping may end up buying from a brand they wouldn’t have considered themselves. According to the consumer research Dan Frommer presented in December, shopping agents based their choices largely on price and reviews. Brand names rarely came into it.",
  "body": "Earlier in the year, much of the attention had gone to whether an agent could actually complete a purchase. After a record day for shopping through agents on Black Friday, a different question came up in the December edition. How could a retailer tell what had influenced a sale when the buyer had never visited its website?",
  "point": "Publishers face a similar difficulty when someone asks an assistant for news. A reader who usually goes straight to the local paper for council coverage might ask an assistant instead whether a planned school closure is going ahead.",
  "refs": [
    167,
    171,
    186,
    187
  ],
  "related": [
    4,
    1
  ],
  "closing": "The shopping research doesn’t tell us how an assistant will choose between news sources. But if the assistant picks up a rewrite from another site, the local paper may have spent months covering the proposal without the reader ever finding out who broke the story."
},
];
const questions=[
["Why did search traffic fall?", 0, "People can now read an answer and ask follow-up questions without leaving Google. That helps explain how search activity could grow even as publishers lost visits. Reach, for example, received 55% fewer visits from Google in the first half of 2026 than in the first half of 2025.", [159, 168, 172, 187]],
["Do people trust AI to produce their news?", 6, "In the Reuters Institute survey, around two-thirds of respondents were comfortable with news produced entirely by journalists, but only 12% felt the same about news produced entirely by AI. People who used AI to find information were much more likely to say they did so because it was quicker than because it was more reliable.", [170, 181]],
["How are newsrooms using AI agents?", 1, "Schibsted’s ARIA can bring together figures on subscriptions, brands and newsroom performance to answer a single question. Mediahuis was developing a system for routine news reporting. In both cases several agents divide up work that would otherwise involve a person moving between tools or asking colleagues for help.", [158, 187]],
["Why are AI costs hard to predict?", 8, "A publisher can usually budget for editing software by counting how many people need a licence. When an AI provider charges for the amount of work its models do, the same team can run up a much bigger bill by asking agents to work on several tasks at once. In November, 78% of the publishing executives WAN-IFRA surveyed said they found it hard to measure what they were getting back.", [183]],
["How do ads reach AI agents?", 4, "Time tested a version of its articles that included sponsored text for AI agents. An assistant could pick up that information when researching a recommendation, even though a reader opening the article on Time’s website would never see the ad.", [151, 171, 182]],
["What happens when a newsroom corrects a story?", 3, "A correction changes the published article, but an assistant that read the earlier version may still have the original figure in its notes. The risk is that it uses those notes for a later briefing without checking the updated article.", [166, 184, 187]],
["Why do AI tools cite Reddit so often?", 5, "A product review might tell you what a device is designed to do. The replies on Reddit can tell you what happened when someone tried it with the same older phone you own. That kind of detail helps explain why Reddit came out ahead of every other site in an analysis of 30 million sources cited by AI tools.", [175]],
["How can editors check a story that changes as you read it?", 2, "An editor can check a finished interactive map before publication. If the map generates a new view for each reader, the newsroom also needs to test the questions readers are likely to ask, check the underlying data and decide what to show when the figures are missing.", [164, 174]],
["Why is it hard for publishers to leave big platforms?", 7, "A broadcaster like Denmark’s DR is expected to reach people who rarely use its own services. Leaving a platform might give it more control over how its work is used, but it could also mean losing touch with the very people it has a public duty to reach.", [150, 180, 186]],
["How will publishers get paid for AI answers?", 9, "Apple reportedly plans to base payments on how often Siri uses a publisher’s journalism. To check a payment, the publisher needs to know what counts as a use and how often that happened. The reporting standard proposed by SPUR could help publishers get those figures.", [154, 179, 185, 186, 187]],
["Where will junior reporters learn to edit?", 10, "Cutting an agency story down to a short news item gave junior reporters a chance to make editorial decisions and discuss them with an editor. As AI takes over more of those assignments, newsrooms will need to make time for that feedback elsewhere, particularly if they expect those reporters to check AI output later on.", [185, 186]],
["Do shopping agents take brands into account?", 11, "In the research Dan Frommer presented in December, price and reviews mattered far more than brand names when AI agents chose what to buy. Whether assistants give similar weight to a news outlet’s reputation when choosing sources is still an open question.", [167, 186, 187]],
];
const focusTerms=["Denmark", "ad", "YouTube", "Genie", "Ahrefs", "WebMCP", "simulated", "guardrails", "ARIA", "Define Media Group", "81,000", "Wharton", "ad pilot", "engagement", "Flipbook", "Groupe M6", "Dreams", "ClawBench", "opt-out", "rationing", "three distinct layers", "Alexa+", "Reach reported", "Snap stopped", "Solaris", "Reddit", "regulating", "Muse", "Dots", "SPUR", "Meta has since", "64%", "Time is testing", "78%", "lock screen", "A newsroom that triples", "Apple will start", "AI tools went mainstream"];
