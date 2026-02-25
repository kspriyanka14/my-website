import type { PeerTutorCaseStudyData } from '@/types';

/**
 * Peer-Tutor Connect Case Study
 *
 * Complete case study data for the Peer-Tutor Connect project.
 * All content for the revamped case study page lives here.
 * Update this file to change content, no component changes needed.
 */

// ─── Top-Level Metadata ────────────────────────────────────────────────────────

export const peerTutorData: PeerTutorCaseStudyData = {
  slug: 'peer-tutor-connect',
  title: 'Peer-Tutor Connect',
  subtitle:
    'A peer tutoring platform that cuts academic help wait times from 24 to 48 hours down to 81 seconds',

  // ─── Video Hero ────────────────────────────────────────────────────────────────

  videoHero: {
    title: 'Peer-Tutor Connect',
    hook: 'A peer tutoring platform where students help each other with coursework through course-specific discussion forums.',
    videoEmbedUrl: 'https://www.youtube.com/embed/LSd3l9PawvI',
  },

  // ─── Research (5 Tabs) ─────────────────────────────────────────────────────────

  research: {
    sectionTitle: 'Project Foundation',
    tabs: [
      // Tab 1: Problem Statement
      {
        id: 'problem',
        label: 'The Problem',
        title: 'The Problem',
        paragraphs: [
          'Students in online courses hit learning blockers at terrible times. 11 PM on a Saturday night, the assignment is due Sunday, and the concept just will not click. They try emailing the professor, knowing the reply will not come until Monday or Tuesday. They check Canvas messages, hoping someone saw their post, but responses take a day or two if they are lucky. Office hours are three days away. Meanwhile, other students in the same class have already figured out that exact concept and are awake right now. They could explain it in a couple of minutes because they just learned it themselves. But there is no easy way to reach them.',
          'Peer-Tutor Connect is a web application that connects those students through course-specific discussion forums. When you log in, forums for your enrolled courses show up automatically. You can browse existing questions to find solutions that helped other students with similar problems, or post your own and get answers from classmates in threaded conversations. Helpful responses can be marked and questions resolved once the issue is sorted out. Anonymous posting is available for anyone who feels uncomfortable asking questions publicly.',
        ],
      },

      // Tab 2: Primary E (Efficiency)
      {
        id: 'efficiency',
        label: 'Primary E',
        title: 'Primary E',
        paragraphs: [
          'Our primary focus is EFFICIENCY. We chose it because the biggest complaint about getting help in online courses is how long everything takes. You run into a problem while studying, send an email or post on Canvas, and then you are stuck. By the time the TA or professor responds, you have either forgotten the context or already moved on. That delay is what frustrates students the most.',
          'Peer-Tutor Connect connects students with peers who can provide immediate explanations, helping them move forward instead of sitting stuck. If we are not making the help-seeking process faster and less frustrating than what exists now, we have not really solved anything. Success means students spend less time waiting and more time actually learning.',
        ],
      },

      // Tab 3: Evaluation Metrics
      {
        id: 'metrics',
        label: 'Evaluation Metrics',
        title: 'Evaluation Metrics',
        paragraphs: [
          'We picked these four metrics because they directly show whether we are actually making the help-seeking process faster. If we are not genuinely improving things, we are just creating another slow discussion board that nobody wants to use.',
        ],
        points: {
          items: [
            {
              title: 'Time to Resolution',
              description:
                'Average time from posting a question to receiving a satisfactory answer. Target is 30 minutes or less. This is the big one because it measures the whole point of our platform.',
            },
            {
              title: 'Time to First Response',
              description:
                'How quickly questions receive their first response. Target is 10 minutes or less. A platform is useless if nobody responds.',
            },
            {
              title: 'Interaction Efficiency',
              description:
                'Number of back-and-forth exchanges needed to fully resolve a learning blocker. Target is 3 or fewer. This measures whether the help is actually helpful or if students need to keep asking follow-ups.',
            },
            {
              title: 'User Satisfaction',
              description:
                'Post-session feedback comparing the platform against traditional support channels. Even if our numbers look good, if students still prefer emailing their professor, we are missing something.',
            },
          ],
        },
      },

      // Tab 4: Target Population
      {
        id: 'population',
        label: 'Target Users',
        title: 'Target Users',
        paragraphs: [
          'College students aged 18 to 25 enrolled in challenging coursework who need immediate academic support outside traditional office hours. Primary focus on students taking STEM and other complex subjects where learning blockers frequently interrupt study sessions. These students study during evening and weekend hours when instructor assistance is unavailable.',
        ],
        points: {
          items: [
            {
              description:
                'Often work part-time or have scheduling conflicts preventing office hours attendance',
            },
            {
              description:
                'Online course students who watch recorded lectures and study asynchronously',
            },
            { description: 'Comfortable using digital collaboration tools' },
            {
              description: 'Have reliable internet access for peer-to-peer interactions',
            },
          ],
        },
      },

      // Tab 5: Industry Data
      {
        id: 'industry',
        label: 'Industry Research',
        title: 'Industry Research',
        paragraphs: [
          'The following industry data from our research gave us our target population and formed the basis for building our persona.',
        ],
        points: {
          items: [
            {
              title: 'EDUCAUSE 2023',
              description:
                'Survey of 1,951 students across 10 U.S. institutions. Students living off campus prefer online and hybrid learning modalities that accommodate varied schedules. Students allowed to choose their own modality show significantly higher satisfaction.',
            },
            {
              title: 'Knack Peer Tutoring',
              description:
                'Peer tutoring platform deployed at 50+ universities. 91% of students reported higher grades after peer tutoring. 81% feel more connected to campus through peer support. 53% had never engaged with academic support before using the platform.',
            },
            {
              title: 'Grand View Research',
              description:
                'Online tutoring market valued at $10.42 billion in 2024, projected 14.5% CAGR through 2030. On-demand tutoring accounts for 76% of global revenue. Growth driven by student demand for immediate, flexible academic support.',
            },
          ],
        },
        links: [
          {
            label: 'EDUCAUSE Report',
            url: 'https://www.educause.edu/ecar/research-publications/2023/students-and-technology-report-flexibility-choice-and-equity-in-the-student-experience/introduction-and-key-findings',
          },
          {
            label: 'Knack Platform',
            url: 'https://www.joinknack.com/',
          },
          {
            label: 'Grand View Research',
            url: 'https://www.grandviewresearch.com/industry-analysis/online-tutoring-services-market',
          },
        ],
      },
    ],
  },

  // ─── User Research ─────────────────────────────────────────────────────────────

  userResearch: {
    sectionTitle: 'Understanding the User',

    // Persona
    persona: {
      name: 'Aditi Sharma',
      demographics: '20 · Computer Science Sophomore · Part-time remote job (15 hours/week)',
      imageSrc: '/images/case-studies/peer-tutor-connect/persona/aditi-sharma.jpg',
      imageAlt: 'Aditi Sharma, Computer Science sophomore',
      keyQuote: 'I wish I could get answers late at night when I actually need them!',
      paragraphs: [
        'Aditi is a 20-year-old sophomore majoring in Computer Science at a large public university. She lives off campus in an apartment and works a part-time remote job to support herself. Balancing work and coursework means she primarily studies late at night and on weekends when her schedule allows.',
        'She faces occasional learning blockers in programming and computer science concepts, which interrupt her study flow and leave her feeling stuck. She values collaborative learning and believes peer explanations are often more relatable than formal textbook definitions, as peers recently navigated the same learning curve.',
      ],
      points: [
        'Prefers fast clarification over waiting for instructor responses',
        'Most serious study sessions happen during evening hours and weekends',
        'Values collaborative learning and peer explanations',
        'Comfortable with digital tools and has reliable internet access',
        'Cannot easily attend on-campus tutoring or office hours due to living off campus and working part-time',
      ],
    },

    // User Story
    userStory: {
      title: "Aditi's Experience with Peer-Tutor Connect",
      paragraphs: [
        'Aditi has been struggling with a tricky recursion problem involving tree traversals in CS 590 Algorithms for the past hour. It is 10:30 PM on a Friday night, and the assignment is due Sunday night. The professor encourages students to discuss problems with peers during the live online lectures, but Aditi does not attend the live sessions due to her part-time work schedule and only watches the Zoom recordings later in the weekend. Office hours will not happen until Tuesday afternoon, which is too late to really digest any help before the deadline. Frustrated but determined, Aditi remembers hearing about Peer-Tutor Connect in class, a new platform where students can get quick help from peers in the same course.',
        'Aditi opens a browser and navigates to Peer-Tutor Connect. She signs in using her university credentials. Upon logging in, Aditi is greeted by a clean dashboard showing a list of courses she is currently enrolled in: CS 590 Algorithms, CS 515 Introduction to Programming in Python, and CS 555 Agile Methods for Software Development. Aditi clicks on CS 590 Algorithms. The CS 590 course page displays like a discussion forum, with recent questions from other students posted as threads. Aditi scrolls through and sees questions about Big O notation, stack implementations, binary search trees, and sorting algorithms. Some threads have multiple replies, while others are still waiting for responses. The interface feels familiar and intuitive, much like Canvas discussions but specifically focused on getting peer help.',
        'Aditi notices a prominent Post Question button at the top of the page. Clicking it opens a simple form asking for the question title and detailed description. She notices a Post Anonymously toggle and appreciates having the option to ask questions without being judged, though she decides to post with her name this time. Aditi types in a clear question title about struggling with recursive tree traversal in the assignment, adds details about the specific confusion, and clicks Submit Question. The question appears instantly in the course thread with a timestamp of just now.',
        'Within five minutes, Aditi gets a notification. Someone has replied. Opening the thread, Aditi sees that a student named Raj, who is also currently taking CS 590 this semester, has posted a detailed response explaining the traversal process step by step, with a specific example. Raj\'s explanation is clear, student-friendly, and directly addresses Aditi\'s confusion. Aditi types a quick follow-up question asking for clarification on one specific part.',
        'Raj responds three minutes later with an even clearer explanation and suggests a helpful resource. Aditi reads through the response carefully, and suddenly, the concept clicks. The blocker that had been frustrating Aditi for over an hour is now resolved in less than fifteen minutes. Aditi marks Raj\'s response as Helpful and adds a thank you reply.',
        'Before logging off, Aditi decides to browse other questions in the thread. One question about stack operations catches her eye. It is something Aditi had figured out just last week after working through several practice problems. Aditi types out a helpful response, sharing the approach that worked and including a link to a useful visualization tool. Posting the response feels rewarding. Aditi realizes that Peer-Tutor Connect is not just about getting help but about building a community where students help each other succeed.',
        'As Aditi closes the laptop and returns to the assignment with renewed confidence, a smile crosses her face. The assignment that seemed impossible twenty minutes ago now feels manageable. No more waiting for Tuesday\'s office hours. No more feeling stuck and alone at 10:30 PM when juggling work and coursework. Peer-Tutor Connect has given Aditi exactly what she needed: immediate help from a peer who understands the material and a supportive community available during her evening study hours. Aditi makes a mental note to check back tomorrow and help another struggling student.',
      ],
    },

    // Storyboard
    storyboard: {
      imageSrc: '/images/case-studies/peer-tutor-connect/storyboard/storyboard.jpg',
      imageAlt:
        'Six-panel storyboard showing Aditi encountering a learning blocker, discovering Peer-Tutor Connect, posting a question, receiving help from a peer, and completing her assignment',
      description:
        'The storyboard captures the key steps from encountering a learning blocker to getting help quickly and then helping others. It shows the complete user flow through our platform.',
    },
  },

  // ─── Prototyping ───────────────────────────────────────────────────────────────

  prototyping: {
    sectionTitle: 'Prototyping & Iterations',

    // Paper Prototype
    paperPrototype: {
      id: 'paper',
      label: 'Paper Prototype',
      title: 'Low Fidelity: Paper Prototype',
      description:
        'Our paper prototype consisted of hand-drawn pages for each major screen: landing page, sign in, course dashboard, question list, post question form, and question details with responses. During testing, we acted as the computer by physically swapping out paper screens when users navigated between pages. The goal was to test whether the navigation made sense and if users could complete basic tasks like finding a course, posting a question, and reading responses before investing time building anything digitally.',
      images: [
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/landing-page.jpg',
          alt: 'Paper prototype: Landing page',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/login-page.jpg',
          alt: 'Paper prototype: Login page',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/course-dashboard.jpg',
          alt: 'Paper prototype: Course dashboard',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/questions-list.jpg',
          alt: 'Paper prototype: Questions list',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/post-question-form.jpg',
          alt: 'Paper prototype: Post question form',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/paper-prototype/question-details.jpg',
          alt: 'Paper prototype: Question details with responses',
        },
      ],
      usersTested: 3,
      userFeedback: [
        'All 3 users completed the entire navigation without getting confused about the flow',
        'Users liked the overall idea and found it useful for getting peer help',
        'No clear purpose for having both a landing page and a separate sign in page when they could be merged into one',
        '1 user suggested adding a help or guide button to assist with navigating the platform',
      ],
    },

    // Medium Fidelity Prototype
    medFiPrototype: {
      id: 'medfi',
      label: 'Figma Prototype',
      title: 'Medium Fidelity: Figma Prototype',
      description:
        'Based on paper prototype feedback, we merged the landing and sign in pages into a single page to eliminate redundant clicks and added a help widget to guide users through the platform. We built all the screens in Figma and linked them together so users could navigate just like they would in the real application.',
      images: [
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/home-sign-in.jpg',
          alt: 'MedFi: Home and sign in page',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/course-dashboard.jpg',
          alt: 'MedFi: Course dashboard',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/help-widget.jpg',
          alt: 'MedFi: Help widget',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/notifications.jpg',
          alt: 'MedFi: Notifications panel',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/post-question-form.jpg',
          alt: 'MedFi: Post question form',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/question-details.jpg',
          alt: 'MedFi: Question details page',
        },
        {
          src: '/images/case-studies/peer-tutor-connect/medfi-prototype/questions-list.jpg',
          alt: 'MedFi: Questions list page',
        },
      ],
      usersTested: 3,
      keyChanges: [
        'Merged landing and sign in pages into one to eliminate redundant clicks',
        'Added a help widget to guide users through the platform',
      ],
      userFeedback: [
        'Users really liked the overall design and found the interface clean and easy to navigate',
        'All users completed tasks successfully with minimal additional feedback',
        '2 users suggested adding search, filter, and sorting options to help quickly find relevant questions',
        'These 3 users had already tested twice and were too familiar to give fresh perspective, so we decided to recruit different users for high fidelity testing',
      ],
      link: {
        label: 'View Figma Prototype',
        url: 'https://figma.fun/wEeFkg',
      },
    },

    // High Fidelity Iterations
    hiFiIterations: [
      // Iteration 1 (n=10)
      {
        id: 'hifi-1',
        label: 'Iteration 1',
        title: '1st Iteration: High Fidelity Prototype',
        description:
          'Our first high fidelity prototype was a fully functional web application built with React, Express, and MongoDB. The main improvements from the medium fidelity prototype were adding search, filter, and sort capabilities so students could quickly find relevant discussions, along with a polished and responsive UI that works across all device sizes. We tested with 10 new users organized as 5 pairs, with one asker and one answerer per pair.',
        images: [
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/login-page.jpg',
            alt: 'HiFi v1: Login page',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/courses-list.jpg',
            alt: 'HiFi v1: Courses dashboard',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/questions-list.jpg',
            alt: 'HiFi v1: Questions list with search and filters',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/post-question-form.jpg',
            alt: 'HiFi v1: Post question form',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/question-responses.jpg',
            alt: 'HiFi v1: Question with responses',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/response-form.jpg',
            alt: 'HiFi v1: Response form',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/question-poster-view.jpg',
            alt: 'HiFi v1: Question poster view',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/help-widget.jpg',
            alt: 'HiFi v1: Help widget',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/notifications.jpg',
            alt: 'HiFi v1: Notifications dropdown',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-1/scroll-to-top.jpg',
            alt: 'HiFi v1: Scroll to top button',
          },
        ],
        usersTested: 10,
        keyChanges: [
          'Added search, filter, and sort for questions based on medium fidelity feedback',
          'Built fully functional web application with React, Express, and MongoDB',
          'Polished responsive UI across all device sizes',
        ],
        userFeedback: [
          '4 users stated the platform was already very good with no specific suggestions for improvement',
          'Users appreciated the overall concept and functionality',
          'Help guide only covered asking questions but did not explain how to reply or other features',
          'Post question form text fields were too large and required scrolling to reach submit, form should fit on one page',
          'Buttons on question detail page were large and visually distracting, helpful answers needed better visual distinction',
          'Question and reply view needed to be more compact to show more content without excessive scrolling',
        ],
      },

      // Iteration 2 (n=10)
      {
        id: 'hifi-2',
        label: 'Iteration 2',
        title: '2nd Iteration: High Fidelity Prototype',
        description:
          'We took all the feedback from iteration 1 and made targeted changes. The help guide now covers all platform features including replying. The question form fields were shrunk so everything fits on one screen without scrolling. The question detail page got a major layout update to be more compact so users can see more replies at once. Helpful answers now stand out with stronger visual emphasis instead of a tiny badge. These changes all support our efficiency goal by reducing friction and making the platform faster to use.',
        images: [
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-2/compact-post-form.jpg',
            alt: 'HiFi v2: Compact post question form',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-2/question-details.jpg',
            alt: 'HiFi v2: Improved question details page',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-2/poster-view.jpg',
            alt: 'HiFi v2: Improved question poster view',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-2/response-form.jpg',
            alt: 'HiFi v2: Improved response form',
          },
        ],
        usersTested: 10,
        keyChanges: [
          'Expanded help guide to cover all platform features including replying',
          'Compact post question form that fits on one screen without scrolling',
          'Major layout update to question detail page to show more replies at once with less distracting buttons',
          'Helpful responses now stand out with stronger visual emphasis',
        ],
        userFeedback: [
          '6 out of 10 users said the platform was already good and had no specific suggestions for improvement',
          'Users found the interface much more usable compared to iteration 1',
          'Dashboard should display the count of new questions for each course without requiring users to click into the course first',
          'There should be a quick reset filters button to view all questions again or quickly find questions on another topic',
        ],
      },

      // Iteration 3 (n=8)
      {
        id: 'hifi-3',
        label: 'Iteration 3',
        title: '3rd Iteration: Final Design',
        description:
          'For the final iteration, we focused on the efficiency optimizations users requested. The reset filters button gives users a quick way to clear all search and filter settings. The new question count badges on the dashboard turned out to be a bigger win than we expected. Students can now scan the dashboard and immediately see which courses have new questions posted in the last 24 hours without opening each course page individually. For answerers especially, this makes finding questions to help with much faster since they can prioritize courses with more recent activity. Both changes directly support our efficiency goal by reducing the number of clicks and time needed to find relevant questions.',
        images: [
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-3/answer-badges-dashboard.jpg',
            alt: 'HiFi v3: Dashboard with new question count badges',
          },
          {
            src: '/images/case-studies/peer-tutor-connect/hifi-3/reset-filters.jpg',
            alt: 'HiFi v3: Reset filters button',
          },
        ],
        usersTested: 8,
        keyChanges: [
          'Added reset filters button to quickly clear all search and filter settings',
          'Added new question count badges to course cards showing questions posted in the last 24 hours',
        ],
        userFeedback: [
          '6 out of 8 users stated they enjoyed the platform very much',
          '5 users had no specific suggestions for improvement and were satisfied with the platform as is',
          'Users appreciated how quickly they could find help and how easy the interface was to use',
          'All major usability issues from previous iterations have been resolved with no significant problems reported',
          '2 users suggested creating a native mobile app version in addition to the responsive web application',
          '1 user suggested adding email notifications in addition to the in-platform notification system',
        ],
      },
    ],
  },

  // ─── Design Results ────────────────────────────────────────────────────────────

  designResults: {
    sectionTitle: 'Design Results',

    // Design Principle Tabs
    principlesTabs: [
      // Heuristics Tab
      {
        id: 'heuristics',
        label: "Nielsen's Heuristics",
        title: "Nielsen's 10 Usability Heuristics",
        paragraphs: [
          'We chose Nielsen\'s 10 Usability Heuristics because they are well-established and cover exactly what we needed to evaluate for a student-facing platform. We went through each heuristic systematically during development to make sure we were not missing anything that would slow students down or confuse them.',
        ],
        points: {
          numbered: true,
          items: [
            {
              title: 'Visibility of System Status',
              description:
                'Toast notifications provide immediate feedback for every action. Loading spinners appear during data processing. The notification bell shows a red breathing badge when new activity occurs.',
            },
            {
              title: 'Match Between System and Real World',
              description:
                'The discussion forum layout mirrors platforms students already know. Uses natural language and familiar course codes like "CS545" that students recognize from their schedules.',
            },
            {
              title: 'User Control and Freedom',
              description:
                'Students can edit or delete their own questions and responses, toggle anonymous posting on or off, navigate back using breadcrumbs, and undo mistakes by editing content immediately.',
            },
            {
              title: 'Consistency and Standards',
              description:
                'Same button styles, card layouts, color scheme, and wording throughout. Works identically on desktop and mobile with proper hover states and focus indicators on all interactive elements.',
            },
            {
              title: 'Error Prevention',
              description:
                'Form validation prevents errors before they happen with immediate feedback on required fields and real-time character counts for titles (200 max) and content (2000 for questions, 1500 for responses). Destructive actions like deleting content require confirmation.',
            },
            {
              title: 'Recognition Rather Than Recall',
              description:
                'Breadcrumb navigation shows exactly where you are. Course cards display on the main dashboard so students do not need to remember course IDs. The help widget is always visible and green "Answered" badges make status recognizable at a glance.',
            },
            {
              title: 'Flexibility and Efficiency of Use',
              description:
                'Power users can submit responses with Ctrl+Enter instead of clicking. Multiple paths to content through browsing, filters, or search. New question count badges help answerers see where help is needed without clicking through each course.',
            },
            {
              title: 'Aesthetic and Minimalist Design',
              description:
                'Each page shows only relevant information with no clutter. Course dashboards show questions, question pages show responses. Clear information hierarchy with proper spacing.',
            },
            {
              title: 'Help Users Recover From Errors',
              description:
                'Error messages are specific and actionable like "Title is required" instead of generic "Invalid input." Toast notifications appear immediately. Users can recover by editing incorrect content.',
            },
            {
              title: 'Help and Documentation',
              description:
                'A floating help widget in the bottom right corner of every page provides guidance without requiring users to leave the page. Most users never needed it because the interface was intuitive enough.',
            },
          ],
        },
        conclusion:
          "Peer-Tutor Connect successfully meets all 10 of Nielsen's Usability Heuristics.",
      },

      // Simplicity Tab
      {
        id: 'simplicity',
        label: 'Laws of Simplicity',
        title: 'Laws of Simplicity',
        paragraphs: [],
        points: {
          items: [
            {
              title: 'Time',
              description:
                'This is our primary E. We cut wait times from 24 to 48 hours down to 81 seconds for first response and 6 minutes for complete resolution. After paper prototype testing, we merged the landing and sign in pages into one screen, eliminating an unnecessary click. Moving to high fidelity, we added search, filter, and sort so students could find relevant questions faster instead of scrolling through everything. In iteration 3, we added new question count badges on the course dashboard. That single change improved response time by 71% because answerers could instantly see which courses had new questions instead of clicking through each one to check.',
            },
            {
              title: 'Organize',
              description:
                'Course-specific dashboards separate everything logically. Click CS545 and you only see CS545 questions. Click CS590 and you only see CS590 questions. This follows SLIP: Sort by course, Label with course codes, Integrate into threaded discussions, Prioritize key actions. Students never scroll through irrelevant content from courses they are not taking.',
            },
            {
              title: 'Learn',
              description:
                'We designed around patterns students already know. The discussion forum layout mirrors discussion boards that students use every day. During paper prototype testing, all 3 users completed the navigation without getting confused. We added a help widget after one user suggested it, but by iteration 3 most users did not need it because the familiar forum pattern made everything intuitive from the start.',
            },
            {
              title: 'Reduce',
              description:
                'After paper prototype testing, users told us the landing page and sign in page served no clear purpose and could be merged to reduce extra clicks. We eliminated that redundancy immediately. In iteration 3, we applied it again with the new question badges, reducing unnecessary navigation by letting answerers directly click on courses with activity instead of checking every course individually. We also kept features minimal throughout development. No upvoting systems, no feature bloat. Just essentials: post question, reply, mark helpful, edit/delete your content, toggle anonymous posting.',
            },
          ],
        },
      },

      // Accessibility Tab
      {
        id: 'accessibility',
        label: 'Accessibility',
        title: 'Accessibility',
        paragraphs: [
          'We made sure our platform meets WCAG 2.2 AAA standards, the strictest level, right from the beginning. This meant using semantic HTML5 tags throughout, proper ARIA labels on every interactive element, good color contrast, full keyboard navigation with visible 3px focus indicators, a skip-to-content link, and screen reader compatibility.',
        ],
        points: {
          items: [
            {
              title: 'Chrome Lighthouse',
              description:
                'Tested all 5 main pages (Home+Sign-in, Course Dashboard, Questions List, Post/Edit Question Form, Question Detail) and every single one scored a perfect 100/100 accessibility score on both desktop and mobile layouts.',
            },
            {
              title: 'axe DevTools',
              description:
                'Scanned every page against WCAG 2.2 AAA requirements, the most thorough test available. Did not find a single issue anywhere, including the notifications dropdown and help widget.',
            },
            {
              title: 'Vision Deficiency Simulations',
              description:
                'Used Chrome DevTools to check how the interface looks with different vision problems including blurred vision, reduced contrast, and different types of colorblindness (protanopia, deuteranopia, tritanopia, and total colorblindness). Could navigate everything and identify all buttons and sections clearly in every simulation.',
            },
            {
              title: 'VoiceOver Testing',
              description:
                "Manually went through the entire app using Apple's screen reader. Tested keyboard navigation, focus states, and announcements. Everything is properly labeled and the navigation flow makes sense.",
            },
          ],
        },
        conclusion:
          'No accessibility issues found. Peer-Tutor Connect meets WCAG 2.2 AAA compliance.',
      },

      // Microinteractions Tab
      {
        id: 'microinteractions',
        label: 'Microinteractions',
        title: 'Microinteractions',
        paragraphs: [
          'We incorporated several micro-interactions throughout the platform to provide immediate feedback and enhance the user experience. Every action gets immediate feedback so students know exactly what happened, whether it is a successful post, a validation error, or a confirmation before deleting something.',
        ],
        points: {
          items: [
            {
              title: 'Scroll to Top Button',
              description:
                'Appears after scrolling down 300 pixels in the bottom right corner. Smooth scrolls to top when clicked and fades out when already at top.',
            },
            {
              title: 'Toast Notifications',
              description:
                'Brief messages (1.5 to 3 seconds) confirm every action with color coding for success or error. Auto-dismiss without cluttering the screen.',
            },
            {
              title: 'Real-time Character Counts',
              description:
                'Update with every keystroke showing characters remaining (200 for title, 2000 for questions, 1500 for responses). Turn red when the limit is exceeded.',
            },
            {
              title: 'Form Validation Feedback',
              description:
                'Red borders and specific error messages appear when required fields are empty or character limits are violated, preventing invalid submissions.',
            },
            {
              title: 'Notification Badge',
              description:
                'Red pulsing animation on the notification bell icon draws attention to new activity and disappears when notifications are read.',
            },
            {
              title: 'Delete Confirmation Modal',
              description:
                'Pops up before deleting questions or responses, requiring explicit confirmation to prevent accidental deletions.',
            },
            {
              title: 'Button Hover Effects',
              description:
                'Visual feedback on all interactive elements through color shifts, subtle scaling, and shadow changes confirming clickability.',
            },
          ],
        },
      },
    ],

    // Results
    results: {
      title: 'Results',
      description:
        'When we hit all our targets in iteration 1, we thought we were done. The numbers looked great. But iteration 3 showed us what real efficiency improvement looks like. That 71% drop in time to first response came from those dashboard badges letting answerers see exactly where help was needed without clicking through every course. We did not just meet efficiency targets on paper. We made the actual experience of getting help genuinely faster and less frustrating. From every measurable angle, the metrics, the feedback, the user satisfaction, we improved efficiency for our target population.',
      iterationComparison: [
        {
          metric: 'Time to First Response',
          iteration1: '284.6s',
          iteration2: '262.6s',
          iteration3: '81.25s',
          improvement: '71%',
        },
        {
          metric: 'Time to Resolution',
          iteration1: '546.6s',
          iteration2: '604.6s',
          iteration3: '376.0s',
          improvement: '31%',
        },
        {
          metric: 'Exchanges per Question',
          iteration1: '3.0',
          iteration2: '2.6',
          iteration3: '2.5',
          improvement: '17%',
        },
        {
          metric: 'User Satisfaction',
          iteration1: '3.63',
          iteration2: '3.85',
          iteration3: '3.8975',
          improvement: '7%',
        },
      ],
    },

    // Reflection
    reflection: {
      title: 'Reflection',
      paragraphs: [
        'The biggest lesson from this project was that hitting your targets early does not mean you are done. We met all our efficiency metrics in iteration 1, but the real improvements came from listening to what users actually struggled with in iterations 2 and 3. Small changes like dashboard badges and a reset filters button had a bigger impact on the experience than we expected.',
        'Each iteration taught us something different. Paper prototyping showed us that familiar patterns work and that redundant pages frustrate users. The Figma prototype confirmed our direction and revealed the need for search and filtering. High fidelity testing with real users exposed interface issues we never would have caught on our own. Going from 4 out of 10 users satisfied in iteration 1 to 6 out of 8 in iteration 3 proved that iterative design actually works when you take feedback seriously.',
        'We built something that solves a real problem students deal with every single day. The feedback throughout all our iterations showed us that students genuinely want this kind of peer support system. They found it useful, they found it efficient, and they appreciated having a way to get help during those late-night study sessions when nobody else is available.',
        'Huge thanks to all 31 users who tested our platform across 5 design iterations and gave us the valuable feedback that made Peer-Tutor Connect what it is today.',
      ],
      links: [
        {
          label: 'View GitHub Code',
          url: 'https://github.com/kspriyanka14/peer-tutor-connect',
        },
      ],
    },
  },
};

// ─── Helper Function ───────────────────────────────────────────────────────────

/** Returns the complete Peer-Tutor Connect case study data */
export function getPeerTutorData(): PeerTutorCaseStudyData {
  return peerTutorData;
}
