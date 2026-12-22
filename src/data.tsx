import type { ReactNode } from 'react'

const B = import.meta.env.BASE_URL
export const asset = (p: string) => encodeURI(`${B}${p}`)

/** [path, alt text, wide (landscape)?, page to preview] */
export type Preview = [src: string, alt: string, wide?: boolean, page?: number]
/** [href, label, primary button?] */
export type DocLink = [href: string, label: string, primary?: boolean]
export type Score = { value: number; decimals: number; suffix?: string; label: string; hi?: boolean }

export type Artifact = {
  id: string
  tag: string
  title: string
  images: Preview[]
  description: string
  details?: { summary: string; body: ReactNode }
  scores?: Score[]
  reflection: string
  links?: DocLink[]
}

export const LINKEDIN = 'https://www.linkedin.com/in/darmani-noel-benjamin-5692a6274/'

export const keywords = ['SMART goals', 'Time log', 'Budgeting', 'Teamwork', 'SWOT', 'Mentorship', 'SBI feedback', 'CLEAR', 'Resume', 'LinkedIn', 'STAR interviews', 'CCNA', 'CCNP ENCOR', 'Security+', 'Red Hat']

export const letter = [
  "When I started this programme, I thought of myself mainly as a technical person, someone who fixes networks, solves problems and learns new tools fast. That's still true. But this programme showed me that the skills around my technical work matter just as much.",
  "I value honesty in my work. When it came to my resume, I wanted every line to reflect what I had actually done, not what sounded impressive. I value hard work and learning by doing. Whether it was building a helpdesk platform from scratch or labbing for my CCNA, I learn best when I get my hands on something. And I'm curious, always wanting to understand how things work and how to make them better.",
  "My biggest growth has been in speaking up. When I was younger, speaking in front of others was a real struggle. In my SWOT, I named public speaking as my main weakness, and I made it a focus area in my Mentorship Growth Plan. Throughout the programme, I kept facing it: recording short role-play responses, giving and receiving feedback with the SBI and CLEAR frameworks, and practising empathetic listening when feedback was hard to hear.",
  "The moment that stood out most was the mock interview. Telling my stories out loud, getting feedback in real time, and improving each answer showed me how much structure and practice change the way I come across. By the final question, I answered on my own and scored 19 out of 20. That was proof that confidence isn't something you either have or don't. You build it, one repetition at a time.",
  "I also learned to plan with purpose: setting SMART goals for my CCNA, tracking how my time really gets spent, and preparing for difficult conversations instead of avoiding them.",
  "So, to myself: keep going. Keep practising, keep asking for feedback, and remember how far repetition has already taken me.",
]

export const artifacts: Artifact[] = [
  {
    id: 'a1', tag: 'Module 1 · Assignment 1 (mandatory)', title: 'SMART Goal Plan: Earning my CCNA',
    images: [['files/Assignment 1 SMART Goal Plan.pdf', 'First page of the SMART Goal Plan document']],
    description: 'A plan to pass the Cisco CCNA 200-301 exam by 28 February 2027. It sets out a SMART goal of at least 10 hours of study a week, labs for every exam domain and 85% on three practice exams, followed by a four-month action plan with monthly checkpoints and strategies for challenges like unpredictable workdays.',
    reflection: 'Before this assignment, I studied whenever I had time, with only a rough idea of when I would sit the exam. Breaking the goal into Specific, Measurable, Achievable, Relevant and Time-bound parts turned an intention into a plan I can track. The most valuable part was the challenges section: it made me plan around my real life, including long workdays and a 2.5-hour commute, instead of an ideal schedule. This goal became the anchor for my later work, including my Mentorship Growth Plan. Since writing it, I have moved my target forward: the current CCNA v1.1 exam retires on 2 February 2027, so I now plan to sit it in January.',
    links: [['files/Assignment 1 SMART Goal Plan.pdf', 'Open document (PDF)', true]],
  },
  {
    id: 'a2', tag: 'Module 1 · Learning Activity 1.2.1', title: 'Three-Day Time Log and Reflection',
    images: [['files/Activity_1.2.1_Time_Log_Darmani_Benjamin.pdf', 'First page of the three-day time log']],
    description: 'A log of every activity across three workdays (28 to 30 October 2026), with the time, duration, category and a productivity rating for each, followed by a reflection report on my time management habits.',
    reflection: "The log showed me something I hadn't noticed: my workday has no fixed structure. Client calls can send me to a site early in the morning or late in the afternoon, my lunch time moved every day, and work and travel took up about 10.5 hours a day. I learned that the answer was not to control everything, but to protect the time I can control. That led directly to flexible evening study blocks and the Pomodoro Technique, which became part of my CCNA plan.",
    links: [['files/Activity_1.2.1_Time_Log_Darmani_Benjamin.pdf', 'Open time log (PDF)', true]],
  },
  {
    id: 'a3', tag: 'Module 1 · Learning Activity 1.8.1', title: 'Budget Plan: Starter Salary and Family Support',
    images: [['files/Activity 1.8.1 Budget Scenario 1.pdf', 'Budget spreadsheet for Scenario 1']],
    description: 'A monthly budget for an EC $2,200 starter salary using the 50/30/20 rule, built as a spreadsheet with formulas. It adjusts spending on wants, plans an emergency fund (EC $1,000 starter target, then three months of expenses), and uses the debt snowball method for repayments.',
    reflection: 'This activity changed how I think about money: an emergency fund comes before investing, because one unexpected cost can undo months of progress. Building the spreadsheet myself, with formulas that check the 50/30/20 split and calculate how long each savings target takes, also gave me practice turning a plan into numbers I can test. These are habits I can apply directly to my own finances as I plan my next career steps.',
    links: [['files/Activity 1.8.1 Budget Scenario 1.pdf', 'Open budget (PDF)', true]],
  },
  {
    id: 'a4', tag: 'Module 1 · Group activity (Group Six)', title: 'Inclusive Workplace Policy: Remote Work and Collaboration Tools',
    images: [['assets/policy.svg', 'Four commitments of the remote work policy section', true]],
    description: 'My section of Group Six\'s Workplace Inclusion and Collaboration Policy. I wrote Section Five, on remote work and collaboration tools, as four commitments, each with an "In practice" example showing how it works day to day.',
    details: {
      summary: 'Read my section',
      body: (
        <>
          <p><b>Commitment 1: Location never limits participation.</b> Remote and on-site employees have equal access to information, meetings and opportunities. <i>In practice:</i> if a meeting is held in the office, a video link is always provided, and remote attendees are invited to speak first so they are not talked over.</p>
          <p><b>Commitment 2: The right tool for the right task.</b> Microsoft Teams or Slack is used for daily messages, Zoom or Teams for meetings, Google Workspace or Microsoft 365 for shared documents, and Asana or Trello for tasks and deadlines, with training for every employee. <i>In practice:</i> a quick question goes in the team chat, not a long email chain, so the whole team can see the answer.</p>
          <p><b>Commitment 3: If it isn't written down, it didn't happen.</b> Agendas are shared before meetings, and notes, recordings and action items after, in a location everyone can access. <i>In practice:</i> a team member who missed a meeting because of a client visit can catch up in five minutes.</p>
          <p><b>Commitment 4: Respect for everyone's clock.</b> Meeting times rotate across time zones and schedules, and deadlines always state the time zone. <i>In practice:</i> deadlines read "5 p.m. AST", and important decisions are never made only in a live call.</p>
        </>
      ),
    },
    reflection: 'This was my first time writing part of a document with classmates I had only met online, with shared deadlines for drafts and comments. I wanted my section to have its own clear format while still fitting the group\'s structure, so I used commitments with real examples instead of a plain list. Writing it made me think about inclusion in a practical way: at work, field technicians often miss meetings because they are at client sites, and simple habits like shared notes keep everyone included.',
  },
  {
    id: 'a5', tag: 'Module 2 · Learning Activity 2.2.1', title: 'SWOT Self-Assessment',
    images: [['files/swot.pdf', 'SWOT self-assessment slide', true]],
    description: 'A personal SWOT analysis on the course template. Strengths: problem-solving, learning quickly and adapting to new technology. Weakness: limited public speaking experience. Opportunities: certifications beyond the CCNA, scholarships, growing IT demand and cybersecurity. Threats: few big tech roles in Grenada and no local data centres.',
    reflection: "Writing my own SWOT forced me to be honest. Naming public speaking as my weakness was uncomfortable, but it gave me something specific to work on for the rest of the programme. Looking at threats like Grenada's small tech market also made me realise that internationally recognised certifications are not optional for me; they are how I compete beyond the local market. This analysis shaped both the goals and the focus areas in my Mentorship Growth Plan.",
    links: [['files/swot.pdf', 'Open SWOT (PDF)', true]],
  },
  {
    id: 'a6', tag: 'Module 2 · Assignment 2 (mandatory)', title: 'Mentorship Growth Plan',
    images: [['files/Assignment 2 Mentorship Growth Plan.pdf', 'First page of the Mentorship Growth Plan']],
    description: 'A three-page plan covering my background, SWOT summary and career strengths, two SMART goals (the CCNA by February 2027, then CompTIA Security+ by July 2027), three mentorship focus areas, my preferred mentorship style and how I will track progress.',
    reflection: 'This assignment taught me that a mentee is not a passive listener. I had to decide what I wanted from mentorship and how I would measure progress. Sequencing my goals, networking first and then security, gave me a realistic path into cybersecurity instead of trying to do everything at once. Choosing public speaking as a focus area meant turning my SWOT weakness into something I would actively work on with my mentor, Ms. Phillip.',
    links: [['files/Assignment 2 Mentorship Growth Plan.pdf', 'Open plan (PDF)', true]],
  },
  {
    id: 'a7', tag: 'Module 2 · Learning Activity 2.5.2', title: 'Introduction Email and Video Call Script for My Mentor',
    images: [['assets/email.svg', 'Introduction email and video call script', true]],
    description: 'A professional introduction email to my mentor, Ms. Kerry-Ann Phillip, and a seven-line script for opening our first video call, both reviewed and improved with an AI tool.',
    details: {
      summary: 'Read the email and script',
      body: (
        <>
          <p><b>Email #1: Introduction to My Mentor</b></p>
          <p><b>Subject:</b> Introduction and Request for Our First Mentorship Meeting</p>
          <p>Dear Ms. Phillip,</p>
          <p>My name is Darmani Benjamin, and I am a participant in the OECS1000 programme. I am pleased to have been assigned to you as my mentor, and I look forward to learning from your experience and guidance.</p>
          <p>I currently work as an IT Support Technician and Network Administrator. My main goals are to continue developing my networking skills, earn advanced certifications, and build my confidence in public speaking.</p>
          <p>I would like to arrange our first meeting at a time that is convenient for you. I am generally available on weekday evenings after 6:00 p.m. and on weekends. Please let me know what time works best for you. I am comfortable meeting via Zoom, Microsoft Teams, or another platform you prefer.</p>
          <p>Thank you for your time and support. I look forward to meeting you and beginning our mentorship.</p>
          <p>Kind regards,<br />D. Benjamin</p>
          <p><b>Script #2: Opening Our First Video Call</b></p>
          <ul>
            <li><b>Me:</b> Good afternoon, Ms. Phillip. Thank you for taking the time to meet with me today.</li>
            <li><b>Ms. Phillip:</b> Good afternoon, Darmani. It's nice to finally meet you.</li>
            <li><b>Me:</b> Likewise! How has your week been so far?</li>
            <li><b>Ms. Phillip:</b> Busy, but good. How about yours?</li>
            <li><b>Me:</b> It's been productive, thanks. Between work and studying, I've been keeping busy.</li>
            <li><b>Me:</b> For today, I thought we could get to know each other, discuss my goals in networking and public speaking, and talk about how often we would like to meet.</li>
            <li><b>Ms. Phillip:</b> That sounds like a great plan. Let's get started.</li>
          </ul>
          <p><b>How the AI Tool Helped</b></p>
          <p>For the email, I used Claude to review the tone, clarity, and professional structure. It suggested a clearer subject line and recommended sharing my general availability instead of proposing a specific time, making the email more respectful of my mentor's schedule.</p>
          <p>For the script, I asked Claude to check that it included a proper greeting, small talk, and a clear purpose for the meeting. It suggested stating my goals for the meeting in one sentence, which gives the conversation a clear direction from the beginning.</p>
        </>
      ),
    },
    reflection: "First impressions matter, and this activity showed me how much structure goes into a good one. Using AI feedback, I changed a single fixed meeting time into my general availability, which respects my mentor's schedule, and opened the call script with a clear purpose for the meeting. I learned that AI is most useful as a reviewer: the goals and the voice are mine, and the tool helps me check tone and clarity.",
  },
  {
    id: 'a8', tag: 'Module 2 · Learning Activity 2.6.2', title: 'CLEAR Framework Email: Ghosted by a Mentor',
    images: [['assets/clear.svg', 'The CLEAR framework steps', true]],
    description: 'A response to a scenario where a mentor stops replying for three weeks, written as an email that uses each step of the CLEAR framework: Clarify, Listen, Empathise, Agree and Respond.',
    details: {
      summary: 'Read the email',
      body: (
        <>
          <p><b>Subject:</b> Checking In on Our Mentorship</p>
          <p>Dear Mr. Grant,</p>
          <p><b>[C: Clarify the issue]</b> I hope you are well. It has been about three weeks since our last meeting, and I haven't received a response to my last two emails, so I wanted to reach out and check in.</p>
          <p><b>[L: Listen actively]</b> I understand you may have a lot on your plate right now. If something has changed with your schedule, or if there is a better way for me to reach you, I would appreciate knowing.</p>
          <p><b>[E: Empathise and acknowledge feelings]</b> I'll be honest that the lack of communication has left me a little unsure about where things stand. I didn't want to seem impatient or ungrateful, because I truly value the time and guidance you have given me so far.</p>
          <p><b>[A: Agree on common ground]</b> I know we both want this mentorship to be useful, and I'm still committed to the goals we established at the start.</p>
          <p><b>[R: Respond with a plan and follow-up]</b> Would a short 20-minute call every two weeks work better for your schedule? If email is easier, I'm also happy to send brief progress updates that you can respond to when you have the time. I'll follow up next Friday unless I hear from you before then.</p>
          <p>Thank you for your time, and I look forward to reconnecting.</p>
          <p>Kind regards,<br />D. Benjamin</p>
        </>
      ),
    },
    reflection: 'My usual instinct with an awkward situation is to wait and hope it fixes itself. The CLEAR framework gave me a way to address it directly while staying respectful. The hardest step was Empathise: saying how the silence made me feel without sounding like I was blaming anyone. This applies well beyond mentorship. At work, I regularly follow up with clients who go quiet, and a clear, calm message with a concrete next step works far better than waiting.',
  },
  {
    id: 'a10', tag: 'Module 3 · Learning Activity 3.2.1', title: 'Journal: Highlighting My Digital Skills and Projects',
    images: [['assets/skills.svg', 'My four strongest digital skill areas', true]],
    description: "A journal entry where I mapped my strongest digital skills (networking, security, systems, and virtualization and labs) to project-based achievements I can show employers, then reflected on a recruiter's video about how resumes are really read.",
    details: {
      summary: 'Read my journal',
      body: (
        <>
          <p><b>My strongest digital skills</b></p>
          <ul>
            <li><b>Networking:</b> TCP/IP, DNS, DHCP, VLAN design and segmentation, inter-VLAN routing, wireless deployment with UniFi and TP-Link Omada</li>
            <li><b>Security:</b> VLAN isolation, network segmentation, ACLs, firewall and VPN concepts</li>
            <li><b>Systems:</b> Windows Server with Active Directory, Ubuntu Server, Linux command line, cloud VPS administration</li>
            <li><b>Virtualization and labs:</b> Proxmox VE, EVE-NG, Docker</li>
          </ul>
          <p><b>Project-based achievements I can highlight</b></p>
          <ul>
            <li><b>Home lab:</b> built an EVE-NG lab to practice enterprise Cisco IOS configurations (OSPF, HSRP, ACLs and multi-site design), plus a Proxmox environment running Windows Server, Active Directory and Ubuntu Server.</li>
            <li><b>Helpdesk platform:</b> built an in-house ticketing system with React, Express and PostgreSQL to replace Freshdesk.</li>
            <li><b>Guest Wi-Fi portal:</b> developing a self-hosted captive portal to replace a paid service for client networks.</li>
            <li><b>Work achievements:</b> restored a UniFi controller outage after hours, and fixed a network loop at a client site.</li>
          </ul>
          <p><b>What I learned from the video</b></p>
          <p>The recruiter explained that resumes usually get about a five-second first glance, so every line has to earn its place. His main point was to profile, not summarize: instead of listing everything I've ever done, I should show exactly what the employer for a specific role is looking for, and customize my resume for each application, especially for competitive remote roles.</p>
          <p>He also warned against company-only jargon. That made me realize I should describe my projects in plain terms, like "in-house ticketing system", not just by their internal names. He also said to cut fluffy phrases like "team player" and focus on concrete, job-related skills and results.</p>
          <p>Some of his tips I'm already following: a simple one-column template, clean fonts and no graphics. One change I'll make is to put my contact details on separate lines instead of one horizontal line, since he said applicant tracking systems read that more reliably. Finally, I'll follow his "plan, do, check, adjust" approach: if my resume isn't getting responses, I'll revise it instead of sending the same version again.</p>
        </>
      ),
    },
    reflection: "Putting my skills next to real projects showed me I had more evidence than I realised: my EVE-NG and Proxmox home lab, an in-house ticketing system, a self-hosted guest Wi-Fi portal, and work wins like restoring a UniFi controller after hours. The recruiter's advice changed how I present that evidence. With only about five seconds to make an impression, I need to profile rather than summarise, describe projects in plain terms instead of internal names, and drop vague phrases. These ideas fed straight into my tailored resume for Assignment 3, including moving my contact details onto separate lines.",
  },
  {
    id: 'a9', tag: 'Module 3 · Assignment 3 (mandatory)', title: 'Tailored Resume and LinkedIn Profile',
    images: [['files/DarmaninBenjamin Resume (BEFORE).pdf', 'Resume before tailoring'], ['files/Darmani Benjamin Resume.pdf', 'Resume after AI tailoring']],
    description: 'My original resume and an AI-tailored version for a real Network Administrator posting with Goddard Enterprises Limited, plus a supporting document showing each piece of AI feedback, the edit it led to, and my reflections. I also rebuilt my LinkedIn headline, About section, experience and skills.',
    reflection: "My starting resume was already keyword-rich, so I expected little to change. Instead, I learned the difference between a strong general resume and one tailored to a specific job. Comparing it to the posting showed skills I had but hadn't listed, such as VoIP and database work. The biggest lesson was about proof: my old bullets described duties, while the new ones show results, like restoring a failed network controller after hours. On LinkedIn, I kept my headline broad so my profile works for employers in the Caribbean and internationally.",
    links: [
      ['files/DarmaninBenjamin Resume (BEFORE).pdf', 'Resume before'],
      ['files/Darmani Benjamin Resume.pdf', 'Resume after', true],
      ['files/Assignment_3_Supporting_Document_Darmani_Benjamin.pdf', 'AI feedback and reflections'],
      [LINKEDIN, 'LinkedIn profile'],
    ],
  },
  {
    id: 'a11', tag: 'Module 3 · Learning Activity 3.6.1', title: 'Mock Interview: Interviews-IQ STAR Method Lab',
    images: [['files/Interviews-iq.com Summary Report - Darmani_Benjamin_f369bf30.pdf', 'Interviews-IQ STAR Method Lab report', false, 2]],
    description: 'A full mock interview simulation for an administrator role, scored on clarity, STAR method usage, tone and response structure, with live coaching between attempts.',
    scores: [
      { value: 86.2, decimals: 1, label: 'overall, out of 100' },
      { value: 70.5, decimals: 1, label: 'STAR structure, out of 80' },
      { value: 19, decimals: 0, suffix: '/20', label: 'final answer, on my own', hi: true },
    ],
    reflection: "This was the most important moment of the programme for me. On my data recovery story, the coach pointed out that I hadn't named the checks I ran or said clearly what was recovered. After adding those details, my Action and Result moved from partial to strong. By the final question, I gave a complete STAR answer on my own and scored 19 out of 20. The report also showed what to keep working on: retelling the full story after feedback, and separating my own work from the team's.",
    links: [['files/Interviews-iq.com Summary Report - Darmani_Benjamin_f369bf30.pdf', 'Open full report (PDF)', true]],
  },
]

export const timeline: [string, string][] = [
  ['December 2026', 'Complete the programme and this ePortfolio'],
  ['January 2027', 'Pass the Cisco CCNA 200-301 before v1.1 retires on 2 February'],
  ['May 2027', 'Pass CCNP ENCOR by the 30 May deadline'],
  ['Next', 'CompTIA Security+ and a Red Hat Enterprise Linux certification'],
]
