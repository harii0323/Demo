import { Topic } from '@/types';

export const FINAL_TOPICS: Topic[] = [
  {
    id: 5,
    number: 5,
    title: 'Practical LO Development & Evaluation',
    description: 'Evaluate learning objects and implement complete development projects with quality assurance',
    color: 'bg-yellow-500',
    icon: '⚙️',
    objectives: [
      'Evaluate learning object quality and effectiveness',
      'Implement complete LO development projects',
      'Apply evaluation frameworks and metrics',
      'Conduct peer review and expert evaluation',
      'Implement improvements based on feedback',
      'Document and package learning objects'
    ],
    content: {
      poster: {
        title: 'LO Evaluation & Quality Metrics',
        template: 'assessment',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'Evaluation Criteria:\n• Content Accuracy & Completeness\n• Learning Effectiveness\n• User Experience & Usability\n• Technical Quality\n• Accessibility Compliance',
            x: 50,
            y: 30,
            width: 400,
            height: 120,
            fontSize: 15,
            color: '#ca8a04'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Quality Metrics:\n✓ Completion Rate\n✓ Average Score\n✓ Time on Task\n✓ User Satisfaction (1-5)\n✓ Performance Improvement',
            x: 50,
            y: 160,
            width: 400,
            height: 100,
            fontSize: 14,
            color: '#b8860b'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'Evaluation Methods:\n• Pre/Post Assessment\n• User Testing Sessions\n• Questionnaires & Surveys\n• Learning Analytics\n• Expert Review',
            x: 50,
            y: 270,
            width: 400,
            height: 110,
            fontSize: 14,
            color: '#a16207'
          }
        ]
      },
      presentation: [
        {
          id: '5-1',
          title: 'Evaluation Frameworks for Learning Objects',
          content: 'Systematic evaluation ensures quality and effectiveness.',
          type: 'content',
          bullets: [
            'ADDIE Evaluation Phase: Assess achievement of learning objectives',
            'Kirkpatrick Model: Reaction, Learning, Behavior, Results',
            'Bloom\'s Taxonomy: Evaluate different cognitive levels',
            'User Experience Metrics: Satisfaction, usability, engagement',
            'Learning Metrics: Knowledge gain, skill development, retention',
            'Technical Metrics: Performance, compatibility, accessibility'
          ]
        },
        {
          id: '5-2',
          title: 'Quality Assurance Process',
          content: 'Systematic QA ensures learning objects meet standards.',
          type: 'content',
          bullets: [
            'Content Review: Accuracy, completeness, currency, appropriateness',
            'Design Review: Instructional design, clarity, organization',
            'Technical Testing: Functionality, performance, compatibility',
            'Accessibility Audit: WCAG compliance, assistive technology',
            'Usability Testing: User interactions, navigation, intuitiveness',
            'Pilot Testing: Real learner feedback before full deployment'
          ]
        },
        {
          id: '5-3',
          title: 'Data Collection & Analytics',
          content: 'Learning analytics provide insights for improvement.',
          type: 'content',
          bullets: [
            'Completion Metrics: Percentage completing LO, time spent',
            'Performance Metrics: Quiz scores, assessment results, pass rate',
            'Engagement Metrics: Click-through rates, interaction frequency',
            'Retention Metrics: How often learners review content',
            'Feedback Data: User surveys, satisfaction ratings',
            'Learning Outcome Metrics: Pre-test vs post-test improvement'
          ]
        },
        {
          id: '5-4',
          title: 'Peer Review & Expert Evaluation',
          content: 'External review provides objective assessment.',
          type: 'content',
          bullets: [
            'Subject Matter Expert Review: Content accuracy and completeness',
            'Instructional Designer Review: Pedagogical soundness',
            'User Experience Expert Review: Usability and accessibility',
            'Technical Expert Review: Technical implementation and standards',
            'Review Criteria: Predefined rubric with scoring',
            'Feedback Documentation: Clear recommendations for improvement'
          ]
        },
        {
          id: '5-5',
          title: 'Iterative Improvement Process',
          content: 'Continuous improvement cycle based on evaluation.',
          type: 'content',
          bullets: [
            'Gather Feedback: Multiple sources and methods',
            'Analyze Results: Identify patterns and key issues',
            'Prioritize Changes: Determine what to improve',
            'Implement Changes: Update content, design, or technology',
            'Re-test: Validate improvements with users',
            'Document Changes: Track versions and modifications'
          ]
        },
        {
          id: '5-6',
          title: 'Packaging & Deployment',
          content: 'Prepare learning objects for distribution and use.',
          type: 'content',
          bullets: [
            'SCORM Packaging: Follow standards for LMS compatibility',
            'Metadata Documentation: Complete LOM information',
            'Version Control: Maintain version history',
            'Licensing & Rights: Document intellectual property',
            'Installation Instructions: Clear deployment guidelines',
            'Support Documentation: User guides, troubleshooting'
          ]
        }
      ],
      mindMap: {
        id: 'mm-5',
        label: 'LO Evaluation',
        children: [
          {
            id: 'mm-5-1',
            label: 'Evaluation Methods',
            children: [
              { id: 'mm-5-1-1', label: 'Pre/Post Testing', children: [] },
              { id: 'mm-5-1-2', label: 'User Surveys', children: [] },
              { id: 'mm-5-1-3', label: 'Peer Review', children: [] },
              { id: 'mm-5-1-4', label: 'Expert Review', children: [] }
            ]
          },
          {
            id: 'mm-5-2',
            label: 'Quality Metrics',
            children: [
              { id: 'mm-5-2-1', label: 'Completion Rate', children: [] },
              { id: 'mm-5-2-2', label: 'Learning Gain', children: [] },
              { id: 'mm-5-2-3', label: 'User Satisfaction', children: [] },
              { id: 'mm-5-2-4', label: 'Performance Data', children: [] }
            ]
          },
          {
            id: 'mm-5-3',
            label: 'Improvement Cycle',
            children: [
              { id: 'mm-5-3-1', label: 'Feedback', children: [] },
              { id: 'mm-5-3-2', label: 'Analysis', children: [] },
              { id: 'mm-5-3-3', label: 'Planning', children: [] },
              { id: 'mm-5-3-4', label: 'Implementation', children: [] },
              { id: 'mm-5-3-5', label: 'Testing', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-5-1',
        type: 'fillblank',
        title: 'Complete Evaluation Statements',
        description: 'Fill in key evaluation and deployment terms',
        items: [
          { id: 'eval-kirkpatrick-model', question: 'The _____ model has four levels: Reaction, Learning, Behavior, Results', correct: 'Kirkpatrick', options: [] },
          { id: 'eval-performance-metric', question: '_____ measures if learners completed and passed the learning object', correct: 'Performance metric', options: [] },
          { id: 'eval-scorm-reference-model', question: 'SCORM stands for _____ _____ _____ Reference Model', correct: 'Shareable Content Object', options: [] },
          { id: 'eval-prepost-improvement', question: 'Pre/Post testing evaluates _____ improvement from the learning object', correct: 'learning', options: [] },
          { id: 'eval-wcag-accessibility', question: 'WCAG ensures _____ compliance for users with disabilities', correct: 'accessibility', options: [] }
        ]
      },
      practicalActivity: {
        id: 'prac-5-1',
        title: 'Conduct LO Evaluation Project',
        steps: [
          {
            id: 'step-1',
            title: 'Select a Learning Object',
            description: 'Choose an LO to evaluate',
            instructions: [
              'Find an existing learning object from repository',
              'Document basic information (title, author, topic)',
              'Preview the complete learning object',
              'Note initial impressions',
              'Prepare evaluation tools'
            ]
          },
          {
            id: 'step-2',
            title: 'Conduct Evaluation',
            description: 'Complete comprehensive evaluation',
            instructions: [
              'Complete evaluation rubric (content, design, technical)',
              'Test all interactive features',
              'Check accessibility (keyboard, screen reader, color)',
              'Calculate engagement metrics if available',
              'Document issues and observations',
              'Rate overall quality (1-5)'
            ]
          },
          {
            id: 'step-3',
            title: 'Create Improvement Plan',
            description: 'Plan enhancements based on evaluation',
            instructions: [
              'List identified issues by priority',
              'Suggest specific improvements',
              'Estimate time and resources needed',
              'Create implementation timeline',
              'Plan follow-up evaluation'
            ]
          }
        ]
      },
      summary: 'Learning object evaluation ensures quality and effectiveness through systematic assessment. Frameworks like Kirkpatrick model provide structure. Multiple methods include user testing, surveys, analytics, peer review, and expert evaluation. Quality metrics track completion, learning gain, satisfaction, and performance. Data-driven analysis informs iterative improvements. Proper packaging and deployment ensure LO compatibility and accessibility across systems.'
    },
    quiz: {
      id: 'quiz-5',
      title: 'Topic 5 Quiz: Evaluation & Implementation',
      description: 'Test your knowledge of LO evaluation and deployment',
      questions: [
        {
          id: 'q1',
          question: 'What is the first level of the Kirkpatrick model?',
          options: ['Learning', 'Reaction', 'Behavior', 'Results'],
          correctAnswer: 1,
          feedback: 'Correct! Reaction measures learner satisfaction.',
          explanation: 'Kirkpatrick levels progress from immediate reaction to long-term results.'
        },
        {
          id: 'q2',
          question: 'What does pre/post testing evaluate?',
          options: [
            'Teacher quality',
            'Learning gain and effectiveness',
            'Student satisfaction',
            'LO features'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Pre/Post testing measures learning improvement.',
          explanation: 'Comparing pre-test and post-test scores shows what students learned.'
        },
        {
          id: 'q3',
          question: 'Which is a learning metric?',
          options: ['Page load speed', 'Quiz score improvement', 'File size', 'Color scheme'],
          correctAnswer: 1,
          feedback: 'Correct! Learning metrics measure knowledge and skill gain.',
          explanation: 'Learning metrics assess achievement of educational objectives.'
        },
        {
          id: 'q4',
          question: 'What does SCORM ensure?',
          options: [
            'Beautiful graphics',
            'LMS compatibility and interoperability',
            'Faster internet',
            'Better video quality'
          ],
          correctAnswer: 1,
          feedback: 'Correct! SCORM is the compatibility standard.',
          explanation: 'SCORM enables learning objects to work across different LMS platforms.'
        },
        {
          id: 'q5',
          question: 'What is accessibility testing?',
          options: [
            'Testing if people can access the internet',
            'Verifying usability by people with disabilities',
            'Testing file access',
            'Security testing'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Accessibility testing ensures universal usability.',
          explanation: 'WCAG standards guide accessibility testing for people with disabilities.'
        },
        {
          id: 'q6',
          question: 'What does peer review in LO evaluation include?',
          options: [
            'Only spelling checks',
            'Feedback from colleagues on content and design',
            'Student grades only',
            'Technical support'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Peer review provides expert feedback.',
          explanation: 'Peers with subject matter expertise review LO quality.'
        },
        {
          id: 'q7',
          question: 'What is an engagement metric?',
          options: [
            'Student happiness',
            'Time spent on LO interactions and features',
            'Quiz difficulty',
            'Video length'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Engagement metrics track interaction.',
          explanation: 'Engagement metrics show how actively learners use the LO.'
        },
        {
          id: 'q8',
          question: 'What should happen after evaluation identifies issues?',
          options: [
            'Ignore them',
            'Plan and implement improvements iteratively',
            'Delete the LO',
            'Leave it unchanged'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Continuous improvement cycle is essential.',
          explanation: 'Feedback drives iterative improvements to enhance effectiveness.'
        },
        {
          id: 'q9',
          question: 'What does LOM metadata include?',
          options: [
            'Only file names',
            'Descriptive information for discovery and reuse',
            'Only images',
            'Student personal data'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Complete metadata enables effective use.',
          explanation: 'LOM provides standardized metadata for learning object discovery.'
        },
        {
          id: 'q10',
          question: 'What is pilot testing?',
          options: [
            'Testing only for pilots',
            'Testing with actual learners before full deployment',
            'Testing without learners',
            'Quick testing'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Pilot testing validates with real users.',
          explanation: 'Pilot testing reveals usability and effectiveness with actual learners.'
        }
      ]
    }
  },

  {
    id: 6,
    number: 6,
    title: 'Internet & E-Learning Technologies',
    description: 'Explore internet infrastructure, tools, and platforms supporting modern e-learning',
    color: 'bg-indigo-500',
    icon: '🌐',
    objectives: [
      'Understand internet infrastructure and connectivity',
      'Explore web technologies and protocols',
      'Identify e-learning platform types and capabilities',
      'Evaluate technology tools for education',
      'Plan e-learning system implementation',
      'Address digital divide and equity issues'
    ],
    content: {
      poster: {
        title: 'Internet & E-Learning Technologies',
        template: 'technical',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'Internet Infrastructure:\n• ISP Connections (Fiber, Cable, DSL)\n• Network Protocols (TCP/IP, HTTP, HTTPS)\n• Cloud Services (Storage, Hosting, Computing)\n• Bandwidth & Reliability',
            x: 50,
            y: 30,
            width: 400,
            height: 120,
            fontSize: 14,
            color: '#4f46e5'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'E-Learning Platforms:\n✓ Learning Management Systems (Moodle, Canvas)\n✓ Video Conferencing (Zoom, Teams)\n✓ Collaborative Tools (Google Workspace)\n✓ Assessment Platforms (Socrative)\n✓ Content Delivery (YouTube, Panopto)',
            x: 50,
            y: 160,
            width: 400,
            height: 120,
            fontSize: 13,
            color: '#4338ca'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'Emerging Technologies:\n• AI/Machine Learning\n• Virtual Reality (VR)\n• Augmented Reality (AR)\n• Adaptive Learning\n• Blockchain for Credentials',
            x: 50,
            y: 290,
            width: 400,
            height: 110,
            fontSize: 14,
            color: '#3730a3'
          }
        ]
      },
      presentation: [
        {
          id: '6-1',
          title: 'Internet Infrastructure for E-Learning',
          content: 'Reliable internet infrastructure is essential for e-learning delivery.',
          type: 'content',
          bullets: [
            'Internet Service Providers (ISPs): Provide connectivity to homes and institutions',
            'Network Technologies: Fiber optics, cable, wireless, DSL',
            'Bandwidth: Determines data transfer speed (Mbps)',
            'Latency: Network delay affecting real-time interaction',
            'Reliability: Uptime percentage and redundancy',
            'Security: Firewalls, encryption, authentication'
          ]
        },
        {
          id: '6-2',
          title: 'Web Protocols & Standards',
          content: 'Standardized protocols enable interoperability across systems.',
          type: 'content',
          bullets: [
            'HTTP/HTTPS: Web communication protocol (S=Secure)',
            'TCP/IP: Internet routing and transmission protocols',
            'DNS: Domain name to IP address translation',
            'FTP/SFTP: File transfer protocols',
            'SMTP/IMAP: Email protocols',
            'SCORM/xAPI: E-learning standards for content sharing'
          ]
        },
        {
          id: '6-3',
          title: 'Learning Management Systems',
          content: 'LMS platforms centralize e-learning delivery and management.',
          type: 'content',
          bullets: [
            'Course Management: Organize content, assignments, assessments',
            'User Management: Student enrollment, role management, groups',
            'Communication Tools: Forums, messaging, announcements',
            'Gradebook: Track scores, provide feedback, generate reports',
            'Analytics: Track completion, engagement, learning outcomes',
            'Integration: Connect with other tools and systems'
          ]
        },
        {
          id: '6-4',
          title: 'Collaborative & Communication Tools',
          content: 'Tools enabling interaction and group work in online learning.',
          type: 'content',
          bullets: [
            'Video Conferencing: Real-time face-to-face interaction (Zoom, Teams)',
            'Instant Messaging: Quick communication (WhatsApp, Slack)',
            'Discussion Forums: Asynchronous discussion and peer learning',
            'Collaborative Documents: Real-time co-authoring (Google Docs)',
            'Project Management: Organize group work and deadlines',
            'Screen Sharing: Support and demonstration capabilities'
          ]
        },
        {
          id: '6-5',
          title: 'Emerging Technologies in E-Learning',
          content: 'Innovative technologies creating new learning possibilities.',
          type: 'content',
          bullets: [
            'Artificial Intelligence: Adaptive learning paths, intelligent tutoring',
            'Virtual Reality: Immersive learning experiences and simulations',
            'Augmented Reality: Overlay digital content on physical world',
            'Gamification: Game mechanics for engagement and motivation',
            'Mobile Learning: Learning on smartphones and tablets',
            'Blockchain: Secure credentialing and learning records'
          ]
        },
        {
          id: '6-6',
          title: 'Digital Divide & Equity Issues',
          content: 'Addressing disparities in technology access and skills.',
          type: 'content',
          bullets: [
            'Access: Internet connectivity, device availability, affordability',
            'Skills: Digital literacy, technology competence levels',
            'Geography: Urban/rural disparities in infrastructure',
            'Socioeconomic: Income-based access inequalities',
            'Accessibility: Needs of people with disabilities',
            'Solutions: Policy, investment, training, open source tools'
          ]
        }
      ],
      mindMap: {
        id: 'mm-6',
        label: 'E-Learning Technologies',
        children: [
          {
            id: 'mm-6-1',
            label: 'Internet Infrastructure',
            children: [
              { id: 'mm-6-1-1', label: 'ISPs', children: [] },
              { id: 'mm-6-1-2', label: 'Network Types', children: [] },
              { id: 'mm-6-1-3', label: 'Bandwidth', children: [] },
              { id: 'mm-6-1-4', label: 'Security', children: [] }
            ]
          },
          {
            id: 'mm-6-2',
            label: 'E-Learning Platforms',
            children: [
              { id: 'mm-6-2-1', label: 'LMS', children: [] },
              { id: 'mm-6-2-2', label: 'Video Conferencing', children: [] },
              { id: 'mm-6-2-3', label: 'Collaboration', children: [] },
              { id: 'mm-6-2-4', label: 'Assessment', children: [] }
            ]
          },
          {
            id: 'mm-6-3',
            label: 'Emerging Tech',
            children: [
              { id: 'mm-6-3-1', label: 'AI', children: [] },
              { id: 'mm-6-3-2', label: 'VR/AR', children: [] },
              { id: 'mm-6-3-3', label: 'Gamification', children: [] },
              { id: 'mm-6-3-4', label: 'Mobile', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-6-1',
        type: 'matching',
        title: 'Match Technologies with Functions',
        description: 'Match e-learning technologies with their primary functions',
        items: [
          { id: '1', question: 'Moodle', correct: 'Learning Management System', options: ['Video conferencing', 'Learning Management System', 'Instant messaging', 'Email service'] },
          { id: '2', question: 'Zoom', correct: 'Video conferencing', options: ['LMS', 'Video conferencing', 'Document storage', 'Assessment tool'] },
          { id: '3', question: 'Google Classroom', correct: 'Course management and collaboration', options: ['Video only', 'Course management and collaboration', 'Chat only', 'File storage only'] },
          { id: '4', question: 'TCP/IP', correct: 'Internet protocol for data transmission', options: ['Email client', 'Internet protocol for data transmission', 'Video player', 'Browser'] },
          { id: '5', question: 'SCORM', correct: 'E-learning content sharing standard', options: ['Video format', 'E-learning content sharing standard', 'Document format', 'Database'] }
        ]
      },
      practicalActivity: {
        id: 'prac-6-1',
        title: 'Evaluate E-Learning Technology Stack',
        steps: [
          {
            id: 'step-1',
            title: 'Assess Your Environment',
            description: 'Analyze current technology infrastructure',
            instructions: [
              'Check internet speed (use speedtest.net)',
              'List available devices and systems',
              'Inventory current e-learning tools used',
              'Identify technology gaps',
              'Note constraints (budget, support, training)'
            ]
          },
          {
            id: 'step-2',
            title: 'Research E-Learning Solutions',
            description: 'Explore appropriate platforms for needs',
            instructions: [
              'Define your e-learning needs and goals',
              'Research 3-5 LMS options (commercial and open source)',
              'Compare features, cost, support, scalability',
              'Review user reviews and case studies',
              'Create comparison matrix'
            ]
          },
          {
            id: 'step-3',
            title: 'Plan Implementation',
            description: 'Create technology adoption plan',
            instructions: [
              'Select best-fit platform for your context',
              'Plan phased rollout timeline',
              'Identify training needs for users',
              'Plan budget and resource requirements',
              'Create evaluation metrics'
            ]
          }
        ]
      },
      summary: 'E-learning relies on robust internet infrastructure, standardized protocols, and integrated platforms. LMS systems centralize course delivery and management. Collaborative tools enable synchronous and asynchronous interaction. Emerging technologies like AI, VR, and AR offer new possibilities. Digital equity remains critical challenge requiring policy, investment, and inclusive design. Strategic technology implementation balances effectiveness, accessibility, and sustainability.'
    },
    quiz: {
      id: 'quiz-6',
      title: 'Topic 6 Quiz: Internet & E-Learning Tech',
      description: 'Test your knowledge of e-learning technologies',
      questions: [
        {
          id: 'q1',
          question: 'What does ISP stand for?',
          options: [
            'Internet Service Provider',
            'Interactive System Protocol',
            'Integrated Software Package',
            'Internet Storage Platform'
          ],
          correctAnswer: 0,
          feedback: 'Correct! ISP provides internet connectivity.',
          explanation: 'Internet Service Providers deliver connectivity to homes and organizations.'
        },
        {
          id: 'q2',
          question: 'What does bandwidth measure?',
          options: [
            'Width of internet cables',
            'Speed of data transfer',
            'Number of users',
            'Cost of internet'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Bandwidth measures data transfer speed.',
          explanation: 'Bandwidth is measured in Mbps (megabits per second).'
        },
        {
          id: 'q3',
          question: 'What is HTTPS?',
          options: [
            'Regular web protocol',
            'Hypertext Transfer Protocol Secure',
            'Email protocol',
            'File transfer protocol'
          ],
          correctAnswer: 1,
          feedback: 'Correct! HTTPS is secure web communication.',
          explanation: 'HTTPS encrypts data between browser and server for security.'
        },
        {
          id: 'q4',
          question: 'Which is a Learning Management System?',
          options: ['Microsoft Word', 'Moodle', 'Adobe Reader', 'Notepad'],
          correctAnswer: 1,
          feedback: 'Correct! Moodle is a popular LMS.',
          explanation: 'LMS platforms organize and deliver online courses.'
        },
        {
          id: 'q5',
          question: 'What is synchronous e-learning?',
          options: [
            'Learning without technology',
            'Real-time interaction with instructor and peers',
            'Recorded lectures only',
            'Self-paced learning'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Synchronous is live interaction.',
          explanation: 'Synchronous learning happens in real-time with live participants.'
        },
        {
          id: 'q6',
          question: 'Which tool is best for real-time video discussion?',
          options: ['Email', 'Zoom or Teams', 'Forum', 'Document'],
          correctAnswer: 1,
          feedback: 'Correct! Video conferencing tools enable real-time video.',
          explanation: 'Video conferencing platforms facilitate face-to-face online meetings.'
        },
        {
          id: 'q7',
          question: 'What is Virtual Reality used for in education?',
          options: [
            'Just entertainment',
            'Immersive learning experiences and simulations',
            'Email',
            'File storage'
          ],
          correctAnswer: 1,
          feedback: 'Correct! VR creates immersive educational experiences.',
          explanation: 'VR enables students to experience complex concepts and scenarios.'
        },
        {
          id: 'q8',
          question: 'What is the digital divide?',
          options: [
            'Division between countries',
            'Disparity in access to technology and digital skills',
            'Split in internet connection',
            'Number of devices'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Digital divide refers to access inequalities.',
          explanation: 'Digital divide includes disparities in connectivity, devices, and skills.'
        },
        {
          id: 'q9',
          question: 'What does DNS do?',
          options: [
            'Downloads files',
            'Translates domain names to IP addresses',
            'Sends emails',
            'Encrypts passwords'
          ],
          correctAnswer: 1,
          feedback: 'Correct! DNS provides name resolution.',
          explanation: 'DNS enables using readable domain names instead of numerical IP addresses.'
        },
        {
          id: 'q10',
          question: 'What makes a technology accessible?',
          options: [
            'Low cost',
            'Works with assistive technology and accommodates diverse needs',
            'Easy to download',
            'Popular brand'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Accessibility serves all learners.',
          explanation: 'Accessible technology works for people with disabilities and diverse needs.'
        }
      ]
    }
  }
];

export default FINAL_TOPICS;
