import { Topic } from '@/types';

export const ENHANCED_QUIZ_DATA = {
  // Additional quiz questions for expansions
  topic1AdditionalQuestions: [
    {
      id: 'q11',
      question: 'Which of the following is an example of ICT hardware?',
      options: ['Microsoft Word', 'Computer Monitor', 'Email', 'Social Media'],
      correctAnswer: 1,
      feedback: 'Correct! A computer monitor is a physical hardware component of ICT.'
    },
    {
      id: 'q12',
      question: 'What is the primary difference between new media and traditional media?',
      options: [
        'New media is always free',
        'New media allows user interaction and participation',
        'New media has no advertisements',
        'New media is only for entertainment'
      ],
      correctAnswer: 1,
      feedback: 'Correct! New media is characterized by user interactivity and active participation.'
    },
    {
      id: 'q13',
      question: 'Which technology is essential for e-learning?',
      options: ['Typewriter', 'Internet and LMS platforms', 'Printing press', 'Telephone only'],
      correctAnswer: 1,
      feedback: 'Correct! Internet connectivity and Learning Management Systems are essential for e-learning.'
    },
    {
      id: 'q14',
      question: 'What role does multimedia play in education?',
      options: [
        'It makes education more expensive',
        'It reduces student engagement',
        'It enhances understanding through multiple sensory inputs',
        'It eliminates the need for textbooks'
      ],
      correctAnswer: 2,
      feedback: 'Correct! Multimedia enhances learning by combining text, images, audio, and video.'
    },
    {
      id: 'q15',
      question: 'Which of the following is a component of ICT infrastructure?',
      options: [
        'Student motivation',
        'Network cabling and routers',
        'Teacher experience',
        'Classroom furniture'
      ],
      correctAnswer: 1,
      feedback: 'Correct! Network infrastructure including cabling and routers is a critical ICT component.'
    }
  ],
  
  topic2AdditionalQuestions: [
    {
      id: 'q11',
      question: 'What is the primary purpose of a Learning Management System?',
      options: [
        'To manage school finances',
        'To organize, deliver, and track learning activities',
        'To prevent student access to content',
        'To replace teachers'
      ],
      correctAnswer: 1,
      feedback: 'Correct! LMS platforms organize content, facilitate learning, and track student progress.'
    },
    {
      id: 'q12',
      question: 'Which characteristic makes a learning object suitable for reuse?',
      options: [
        'It is very large',
        'It is self-contained and not dependent on specific contexts',
        'It is expensive',
        'It only works in one system'
      ],
      correctAnswer: 1,
      feedback: 'Correct! Reusability requires learning objects to be independent and self-contained.'
    },
    {
      id: 'q13',
      question: 'What is the advantage of modularity in learning objects?',
      options: [
        'It makes learning harder',
        'It allows updates and modifications without affecting the entire system',
        'It requires more storage',
        'It reduces interactivity'
      ],
      correctAnswer: 1,
      feedback: 'Correct! Modularity allows individual components to be updated independently.'
    },
    {
      id: 'q14',
      question: 'How do learning objects support different learning styles?',
      options: [
        'They do not',
        'Through multiple content formats and interaction methods',
        'Only for visual learners',
        'Only for auditory learners'
      ],
      correctAnswer: 1,
      feedback: 'Correct! Learning objects support multiple modalities to accommodate different learning preferences.'
    },
    {
      id: 'q15',
      question: 'What does SCORM standard ensure?',
      options: [
        'Better graphics',
        'Faster loading',
        'Compatibility across different LMS platforms',
        'Lower costs'
      ],
      correctAnswer: 2,
      feedback: 'Correct! SCORM enables learning objects to work across different platforms and systems.'
    }
  ]
};

export const SAMPLE_QUIZ_BANKS = {
  ict_basics: [
    {
      id: 'ict-1',
      category: 'Hardware',
      question: 'Which of the following best describes computer hardware?',
      options: [
        'Instructions that tell a computer what to do',
        'Physical components and devices of a computer',
        'The internet connection',
        'User interface design'
      ],
      correctAnswer: 1,
      explanation: 'Hardware refers to the tangible physical components like CPU, RAM, drives, and peripherals.',
      difficulty: 'easy'
    },
    {
      id: 'ict-2',
      category: 'Software',
      question: 'What are examples of application software?',
      options: [
        'Operating systems only',
        'Microsoft Windows, Mac OS, Linux',
        'Microsoft Office, Adobe Creative Suite, Web Browsers',
        'Computer circuits'
      ],
      correctAnswer: 2,
      explanation: 'Application software includes programs designed for end-users like Office, browsers, and design tools.',
      difficulty: 'easy'
    },
    {
      id: 'ict-3',
      category: 'Networks',
      question: 'What is the primary function of a Local Area Network (LAN)?',
      options: [
        'To connect computers globally',
        'To connect computers within a limited geographic area',
        'To backup files only',
        'To provide internet to all devices'
      ],
      correctAnswer: 1,
      explanation: 'LANs connect computers in close proximity like offices, schools, or homes.',
      difficulty: 'medium'
    },
    {
      id: 'ict-4',
      category: 'Internet',
      question: 'Which protocol is used for sending emails?',
      options: ['HTTP', 'FTP', 'SMTP', 'DNS'],
      correctAnswer: 2,
      explanation: 'SMTP (Simple Mail Transfer Protocol) is used for sending emails between mail servers.',
      difficulty: 'medium'
    },
    {
      id: 'ict-5',
      category: 'Security',
      question: 'What is the main purpose of a firewall?',
      options: [
        'To speed up internet',
        'To prevent unauthorized access while allowing legitimate traffic',
        'To download files faster',
        'To replace antivirus software'
      ],
      correctAnswer: 1,
      explanation: 'Firewalls act as barriers that control incoming and outgoing network traffic.',
      difficulty: 'medium'
    }
  ],

  new_media_concepts: [
    {
      id: 'nm-1',
      category: 'Digital Media',
      question: 'Which is a characteristic of new media?',
      options: [
        'Passive consumption',
        'One-way communication',
        'User-generated content and interactivity',
        'Permanent storage only'
      ],
      correctAnswer: 2,
      explanation: 'New media features active user participation, content creation, and interactive experiences.',
      difficulty: 'easy'
    },
    {
      id: 'nm-2',
      category: 'Social Media',
      question: 'Which social media platform emphasizes visual content sharing?',
      options: ['LinkedIn', 'Twitter', 'Instagram', 'Wikipedia'],
      correctAnswer: 2,
      explanation: 'Instagram is primarily focused on photo and video sharing with visual storytelling.',
      difficulty: 'easy'
    },
    {
      id: 'nm-3',
      category: 'Multimedia',
      question: 'What does multimedia include?',
      options: [
        'Only text and images',
        'Text, images, audio, video, and interactive elements',
        'Only video content',
        'Only audio content'
      ],
      correctAnswer: 1,
      explanation: 'Multimedia combines multiple content types to create rich, engaging experiences.',
      difficulty: 'easy'
    },
    {
      id: 'nm-4',
      category: 'Digital Literacy',
      question: 'What is digital literacy?',
      options: [
        'Ability to read and write',
        'Ability to navigate, evaluate, and create digital content responsibly',
        'Ability to use email',
        'Ability to download files'
      ],
      correctAnswer: 1,
      explanation: 'Digital literacy encompasses skills to effectively use digital tools and understand digital content.',
      difficulty: 'medium'
    },
    {
      id: 'nm-5',
      category: 'Web Technologies',
      question: 'What is a blog?',
      options: [
        'A type of virus',
        'A website where users regularly publish written content, articles, or updates',
        'A social networking site only',
        'A news outlet'
      ],
      correctAnswer: 1,
      explanation: 'Blogs are platforms for regular content publishing where users can share their thoughts and expertise.',
      difficulty: 'easy'
    }
  ],

  elearning_systems: [
    {
      id: 'el-1',
      category: 'LMS Platforms',
      question: 'Which of these is an example of a Learning Management System?',
      options: ['Facebook', 'Moodle', 'Instagram', 'Microsoft Word'],
      correctAnswer: 1,
      explanation: 'Moodle is a widely-used open-source LMS for managing online courses and learning activities.',
      difficulty: 'easy'
    },
    {
      id: 'el-2',
      category: 'Synchronous Learning',
      question: 'What is synchronous e-learning?',
      options: [
        'Learning at your own pace',
        'Real-time interaction between instructor and students',
        'Learning without technology',
        'Recorded lectures only'
      ],
      correctAnswer: 1,
      explanation: 'Synchronous learning involves live interaction where all participants are online at the same time.',
      difficulty: 'medium'
    },
    {
      id: 'el-3',
      category: 'Asynchronous Learning',
      question: 'Which is an example of asynchronous learning?',
      options: [
        'Live video conference',
        'Pre-recorded video lectures available for viewing anytime',
        'Real-time classroom instruction',
        'In-person workshop'
      ],
      correctAnswer: 1,
      explanation: 'Asynchronous learning allows learners to access materials at their own pace and time.',
      difficulty: 'medium'
    },
    {
      id: 'el-4',
      category: 'Blended Learning',
      question: 'What characterizes blended learning?',
      options: [
        'Only online instruction',
        'Only face-to-face instruction',
        'Combination of online and face-to-face learning',
        'Learning without any technology'
      ],
      correctAnswer: 2,
      explanation: 'Blended learning integrates online digital tools with traditional classroom instruction.',
      difficulty: 'medium'
    },
    {
      id: 'el-5',
      category: 'MOOC',
      question: 'What does MOOC stand for?',
      options: [
        'Mobile Online Operating Course',
        'Massive Open Online Course',
        'Major Online Organized Class',
        'Multi-Object Online Catalog'
      ],
      correctAnswer: 1,
      explanation: 'MOOCs are large-scale online courses available to unlimited participants worldwide.',
      difficulty: 'medium'
    }
  ],

  learning_objects: [
    {
      id: 'lo-1',
      category: 'LO Definition',
      question: 'What best defines a learning object?',
      options: [
        'Any document about learning',
        'A self-contained unit of learning designed to achieve specific objectives',
        'A book or textbook',
        'A classroom'
      ],
      correctAnswer: 1,
      explanation: 'Learning objects are digital resources designed to be reused and achieve specific learning goals.',
      difficulty: 'easy'
    },
    {
      id: 'lo-2',
      category: 'Granularity',
      question: 'What is granularity in learning objects?',
      options: [
        'The visual quality',
        'The appropriate size and scope of the learning object',
        'The cost',
        'The color scheme'
      ],
      correctAnswer: 1,
      explanation: 'Granularity refers to the size of a learning object - typically covering one concept or skill.',
      difficulty: 'medium'
    },
    {
      id: 'lo-3',
      category: 'Metadata',
      question: 'Why is metadata important in learning objects?',
      options: [
        'It makes the object look better',
        'It helps identify, describe, and discover learning objects',
        'It increases file size',
        'It is not important'
      ],
      correctAnswer: 1,
      explanation: 'Metadata provides information like title, author, subject, enabling efficient discovery and use.',
      difficulty: 'medium'
    },
    {
      id: 'lo-4',
      category: 'LO Development',
      question: 'Which is the first step in learning object development?',
      options: [
        'Create multimedia',
        'Design the interface',
        'Define clear learning objectives',
        'Write assessment questions'
      ],
      correctAnswer: 2,
      explanation: 'Clear learning objectives guide all subsequent development and assessment design.',
      difficulty: 'easy'
    },
    {
      id: 'lo-5',
      category: 'Accessibility',
      question: 'What makes a learning object accessible?',
      options: [
        'Having a modern design',
        'Using only text',
        'Usable by all learners including those with disabilities',
        'Being free of cost'
      ],
      correctAnswer: 2,
      explanation: 'Accessibility means designing for diverse learners including those with visual, auditory, or motor disabilities.',
      difficulty: 'medium'
    }
  ],

  internet_networking: [
    {
      id: 'net-1',
      category: 'Network Types',
      question: 'What is the difference between LAN and WAN?',
      options: [
        'Speed only',
        'LAN covers small area, WAN covers large geographic area',
        'Cost only',
        'Technology used'
      ],
      correctAnswer: 1,
      explanation: 'LANs connect nearby devices (office/home), WANs connect devices across cities/countries.',
      difficulty: 'easy'
    },
    {
      id: 'net-2',
      category: 'Domain Names',
      question: 'What is a domain name?',
      options: [
        'A type of virus',
        'A human-readable address for accessing websites',
        'A file format',
        'A programming language'
      ],
      correctAnswer: 1,
      explanation: 'Domain names (like google.com) are easy-to-remember addresses translated to IP addresses by DNS.',
      difficulty: 'easy'
    },
    {
      id: 'net-3',
      category: 'DNS',
      question: 'What is the primary function of DNS?',
      options: [
        'Send emails',
        'Translate domain names to IP addresses',
        'Provide internet connection',
        'Secure passwords'
      ],
      correctAnswer: 1,
      explanation: 'DNS acts as a directory service converting human-readable domain names to machine IP addresses.',
      difficulty: 'medium'
    },
    {
      id: 'net-4',
      category: 'ISP',
      question: 'What does an ISP do?',
      options: [
        'Manufactures computers',
        'Provides internet connectivity and related services to customers',
        'Creates websites',
        'Installs software'
      ],
      correctAnswer: 1,
      explanation: 'ISPs are companies that provide internet access and associated services to users and businesses.',
      difficulty: 'easy'
    },
    {
      id: 'net-5',
      category: 'IP Addresses',
      question: 'What is an IP address?',
      options: [
        'An Internet Provider code',
        'A unique numerical label identifying devices on a network',
        'A type of website',
        'A password'
      ],
      correctAnswer: 1,
      explanation: 'IP addresses uniquely identify devices on networks, enabling data routing and communication.',
      difficulty: 'medium'
    }
  ]
};

export const TOPICS: Topic[] = [
  {
    id: 1,
    number: 1,
    title: 'Orientation to ICT and New Media',
    description: 'Understanding ICT fundamentals and the role of new media in modern education',
    color: 'bg-blue-500',
    icon: '🖥️',
    objectives: [
      'Understand the meaning and components of ICT',
      'Differentiate between traditional and new media',
      'Identify applications of ICT in education',
      'Explore the role of multimedia and internet technologies',
      'Analyze advantages and challenges of ICT adoption'
    ],
    content: {
      poster: {
        title: 'ICT & New Media Fundamentals',
        template: 'infographic',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'ICT = Information and Communication Technology: Tools and processes for handling, storing, and sharing information',
            x: 50,
            y: 30,
            width: 400,
            height: 70,
            fontSize: 18,
            color: '#1e40af',
            fontWeight: 'bold'
          },
          {
            id: 'section-2',
            type: 'text',
            content: '5 Key Components:\n• Hardware (Computers, Servers, Networks)\n• Software (Applications, OS)\n• Networking (Internet, Connectivity)\n• Data (Information)\n• People (Users and Administrators)',
            x: 50,
            y: 110,
            width: 400,
            height: 100,
            fontSize: 14,
            color: '#1f2937'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'New Media Characteristics:\n• Digital and interactive\n• User-generated content\n• Multi-device compatible\n• Real-time communication\n• Global reach',
            x: 50,
            y: 220,
            width: 400,
            height: 100,
            fontSize: 14,
            color: '#15803d'
          },
          {
            id: 'section-4',
            type: 'text',
            content: 'ICT in Education:\n✓ E-Learning Platforms\n✓ Virtual Classrooms\n✓ Digital Libraries\n✓ Assessments\n✓ Collaboration Tools',
            x: 50,
            y: 330,
            width: 400,
            height: 100,
            fontSize: 14,
            color: '#9333ea'
          }
        ]
      },
      presentation: [
        {
          id: '1-1',
          title: 'What is ICT?',
          content: 'Information and Communication Technology encompasses all technologies used to handle information and facilitate communication. It integrates computing and telecommunications to enable the creation, processing, storage, and exchange of information.',
          type: 'title',
          bullets: [
            'Computing: Devices for data processing',
            'Telecommunications: Networks for communication',
            'Integration: Unified information systems',
            'Purpose: Improve efficiency and effectiveness'
          ]
        },
        {
          id: '1-2',
          title: 'ICT Components in Detail',
          content: 'ICT systems are composed of five interconnected elements working together.',
          type: 'content',
          bullets: [
            'Hardware: Physical devices (CPU, RAM, storage, peripherals)',
            'Software: Programs and applications (OS, apps, utilities)',
            'Networking: Infrastructure for connection (routers, cables, protocols)',
            'Data: Information stored, processed, and transmitted',
            'People: Users, administrators, developers, and support staff'
          ]
        },
        {
          id: '1-3',
          title: 'Understanding New Media',
          content: 'New Media represents digital content and platforms that emphasize interactivity, user participation, and multimedia elements. It contrasts with traditional one-way broadcast media.',
          type: 'content',
          bullets: [
            'Digital Format: Exists as data processable by computers',
            'Interactive: Users can engage and respond',
            'User-Generated: Content created by users, not just professionals',
            'Multimedia: Combines text, images, audio, video',
            'Mobile-First: Optimized for smartphones and tablets'
          ]
        },
        {
          id: '1-4',
          title: 'ICT vs Traditional Media Comparison',
          content: 'New Media has fundamentally transformed communication and information sharing.',
          type: 'content',
          bullets: [
            'Traditional: Broadcast model, one-way, limited interactivity, mass audience',
            'New Media: Interactive, two-way communication, targeted audiences',
            'Traditional: Fixed format, time-dependent access',
            'New Media: Flexible format, on-demand access',
            'Traditional: Passive consumption, New Media: Active participation'
          ]
        },
        {
          id: '1-5',
          title: 'Applications of ICT in Education',
          content: 'ICT has revolutionized educational delivery and learning methodologies.',
          type: 'content',
          bullets: [
            'E-Learning Platforms: Online course delivery and management',
            'Virtual Classrooms: Real-time interaction from anywhere',
            'Learning Management Systems: Organize and track learning',
            'Digital Resources: Access to vast libraries of materials',
            'Online Assessments: Automatic grading and instant feedback',
            'Collaboration Tools: Group projects and peer learning'
          ]
        },
        {
          id: '1-6',
          title: 'Advantages and Challenges of ICT in Education',
          content: 'While ICT offers tremendous benefits, implementation comes with challenges.',
          type: 'content',
          bullets: [
            'Advantages: Accessibility, flexibility, engaging content, data-driven learning',
            'Challenges: Digital divide, technical issues, training requirements',
            'Infrastructure: Need for reliable internet and devices',
            'Pedagogy: Requires rethinking teaching methods',
            'Support: Technical support and teacher training essential'
          ]
        }
      ],
      mindMap: {
        id: 'mm-1',
        label: 'ICT & New Media',
        children: [
          {
            id: 'mm-1-1',
            label: 'ICT Components',
            children: [
              { id: 'mm-1-1-1', label: 'Hardware', children: [
                { id: 'mm-1-1-1-1', label: 'Computers', children: [] },
                { id: 'mm-1-1-1-2', label: 'Servers', children: [] },
                { id: 'mm-1-1-1-3', label: 'Peripherals', children: [] }
              ]},
              { id: 'mm-1-1-2', label: 'Software', children: [
                { id: 'mm-1-1-2-1', label: 'Operating Systems', children: [] },
                { id: 'mm-1-1-2-2', label: 'Applications', children: [] }
              ]},
              { id: 'mm-1-1-3', label: 'Networking', children: [] },
              { id: 'mm-1-1-4', label: 'Data', children: [] },
              { id: 'mm-1-1-5', label: 'People', children: [] }
            ]
          },
          {
            id: 'mm-1-2',
            label: 'New Media Features',
            children: [
              { id: 'mm-1-2-1', label: 'Digital', children: [] },
              { id: 'mm-1-2-2', label: 'Interactive', children: [] },
              { id: 'mm-1-2-3', label: 'User-Generated', children: [] },
              { id: 'mm-1-2-4', label: 'Multimedia', children: [
                { id: 'mm-1-2-4-1', label: 'Text', children: [] },
                { id: 'mm-1-2-4-2', label: 'Images', children: [] },
                { id: 'mm-1-2-4-3', label: 'Audio', children: [] },
                { id: 'mm-1-2-4-4', label: 'Video', children: [] }
              ]}
            ]
          },
          {
            id: 'mm-1-3',
            label: 'Applications in Education',
            children: [
              { id: 'mm-1-3-1', label: 'E-Learning Platforms', children: [] },
              { id: 'mm-1-3-2', label: 'Virtual Classrooms', children: [] },
              { id: 'mm-1-3-3', label: 'LMS', children: [] },
              { id: 'mm-1-3-4', label: 'Digital Libraries', children: [] },
              { id: 'mm-1-3-5', label: 'Online Assessments', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-1-1',
        type: 'matching',
        title: 'Match ICT Components with Examples',
        description: 'Match each ICT component with its correct example',
        items: [
          { id: '1', question: 'Hardware', correct: 'Computer Monitor', options: ['Computer Monitor', 'Excel Spreadsheet', 'Internet Connection', 'User Training'] },
          { id: '2', question: 'Software', correct: 'Microsoft Word', options: ['Computer Monitor', 'Microsoft Word', 'Network Cable', 'Administrator'] },
          { id: '3', question: 'Networking', correct: 'Wi-Fi Router', options: ['Hard Drive', 'Keyboard', 'Wi-Fi Router', 'Antivirus Program'] },
          { id: '4', question: 'Data', correct: 'Student Records', options: ['CPU', 'Database Records', 'Keyboard', 'Speaker'] },
          { id: '5', question: 'People', correct: 'IT Administrator', options: ['Monitor', 'Printer', 'IT Administrator', 'Database'] }
        ]
      },
      practicalActivity: {
        id: 'prac-1-1',
        title: 'Identify ICT in Your Daily Life',
        steps: [
          {
            id: 'step-1',
            title: 'List ICT Tools',
            description: 'Identify 10 ICT tools you use daily',
            instructions: [
              'Make a list of all devices and software you use',
              'Categorize each as Hardware, Software, or Networking',
              'Write down the primary function of each tool',
              'Identify which are essential for education/work'
            ],
            example: 'Smartphone (Hardware), Gmail (Software), Home WiFi (Networking)'
          },
          {
            id: 'step-2',
            title: 'Analyze New Media Usage',
            description: 'Document your interaction with new media',
            instructions: [
              'Track new media platforms you use (social, email, apps)',
              'Note the interactive features you use',
              'Document how you create or share content',
              'Identify content you consume vs. create',
              'Reflect on the role of new media in your learning'
            ],
            example: 'YouTube (consume), Instagram (share photos), WhatsApp (communicate)'
          },
          {
            id: 'step-3',
            title: 'Evaluate ICT Impact',
            description: 'Assess the impact of ICT on a specific area',
            instructions: [
              'Choose a sector: Education, Healthcare, Business, etc.',
              'Research how ICT has changed that sector',
              'Identify benefits and challenges',
              'Propose one improvement using ICT',
              'Present your findings'
            ]
          }
        ]
      },
      summary: 'ICT encompasses all technologies for information handling and communication, including hardware, software, networking, data, and people. New Media represents digital, interactive content where users actively participate. ICT has transformed education through e-learning platforms, virtual classrooms, and digital libraries. Understanding ICT fundamentals is essential for thriving in the digital economy and leveraging technology for educational excellence.'
    },
    quiz: {
      id: 'quiz-1',
      title: 'Topic 1 Quiz: ICT and New Media',
      description: 'Test your understanding of ICT fundamentals and new media concepts',
      questions: [
        {
          id: 'q1',
          question: 'What does ICT stand for?',
          options: ['Information and Communication Technology', 'Internet and Computer Technology', 'Interactive Computer Training', 'Integrated Communication Tools'],
          correctAnswer: 0,
          feedback: 'Correct! ICT stands for Information and Communication Technology.',
          explanation: 'ICT is a broad term encompassing all technologies used to process, store, and communicate information.'
        },
        {
          id: 'q2',
          question: 'Which is NOT a component of ICT?',
          options: ['Hardware', 'Software', 'Culture', 'Networking'],
          correctAnswer: 2,
          feedback: 'Correct! Culture is not a component of ICT.',
          explanation: 'The main components are Hardware, Software, Networking, Data, and People.'
        },
        {
          id: 'q3',
          question: 'What is the main characteristic of New Media?',
          options: ['One-way communication', 'Interactivity and user participation', 'Limited accessibility', 'Static content'],
          correctAnswer: 1,
          feedback: 'Correct! New Media is characterized by interactivity and user participation.',
          explanation: 'New Media allows users to create, share, and interact with content actively.'
        },
        {
          id: 'q4',
          question: 'Which is an example of new media?',
          options: ['Television', 'Radio', 'Social Media', 'Newspaper'],
          correctAnswer: 2,
          feedback: 'Correct! Social Media is an example of new media.',
          explanation: 'Social media platforms like Facebook, Twitter, and Instagram are new media because they allow user interaction and content creation.'
        },
        {
          id: 'q5',
          question: 'How has ICT changed education?',
          options: ['Made education more expensive', 'Enabled e-learning and virtual classrooms', 'Reduced student engagement', 'Eliminated the need for teachers'],
          correctAnswer: 1,
          feedback: 'Correct! ICT has enabled e-learning and virtual classrooms.',
          explanation: 'ICT has created new teaching and learning methods like online courses, virtual labs, and digital resources.'
        },
        {
          id: 'q6',
          question: 'What is an advantage of using ICT in education?',
          options: ['Students cannot collaborate', 'Limited access to resources', 'Access to vast digital libraries and resources', 'Reduced interactivity'],
          correctAnswer: 2,
          feedback: 'Correct! Major advantage is access to vast digital libraries and educational resources.',
          explanation: 'ICT provides instant access to unlimited learning materials globally.'
        },
        {
          id: 'q7',
          question: 'Which application of ICT allows students to learn without physical presence?',
          options: ['Traditional classroom', 'Library', 'E-Learning', 'Newspaper'],
          correctAnswer: 2,
          feedback: 'Correct! E-Learning enables remote learning.',
          explanation: 'E-Learning platforms allow students to access courses and learn from anywhere with internet connection.'
        },
        {
          id: 'q8',
          question: 'What role does the internet play in ICT?',
          options: ['It has no role', 'It provides networking infrastructure for communication', 'It is only for entertainment', 'It replaces all other technologies'],
          correctAnswer: 1,
          feedback: 'Correct! The internet provides essential networking infrastructure.',
          explanation: 'The internet connects devices globally, enabling communication and information sharing.'
        },
        {
          id: 'q9',
          question: 'Which is a characteristic of multimedia?',
          options: ['Uses only text', 'Combines multiple types of content (text, audio, video, images)', 'Is only for entertainment', 'Cannot be edited'],
          correctAnswer: 1,
          feedback: 'Correct! Multimedia combines multiple content types.',
          explanation: 'Multimedia uses various media formats together to create engaging learning experiences.'
        },
        {
          id: 'q10',
          question: 'How do users interact with New Media?',
          options: ['Only passively watching', 'Actively creating, sharing, and commenting on content', 'Not at all', 'Only reading text'],
          correctAnswer: 1,
          feedback: 'Correct! Users actively participate in New Media.',
          explanation: 'New Media empowers users as content creators and participants, not passive consumers.'
        }
      ]
    }
  },

  {
    id: 2,
    number: 2,
    title: 'E-Learning Systems & Learning Objects',
    description: 'Explore e-learning systems and the development of reusable learning objects',
    color: 'bg-green-500',
    icon: '📚',
    objectives: [
      'Understand e-learning systems and their components',
      'Grasp the concept of learning objects',
      'Learn the learning object development process',
      'Recognize key characteristics and components of learning objects',
      'Apply learning objects in educational contexts'
    ],
    content: {
      poster: {
        title: 'E-Learning and Learning Objects',
        template: 'educational',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'E-Learning: Electronic delivery of learning content and instruction using digital technologies',
            x: 50,
            y: 30,
            width: 400,
            height: 70,
            fontSize: 20,
            color: '#16a34a',
            fontWeight: 'bold'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Learning Object: Self-contained, reusable unit of learning with specific objectives\n\nKey Feature: Can be used independently or combined with other learning objects',
            x: 50,
            y: 110,
            width: 400,
            height: 90,
            fontSize: 15,
            color: '#15803d'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'E-Learning System Components:\n• LMS (Learning Management System)\n• Content Repository\n• Assessment Tools\n• Communication Tools\n• Analytics Dashboard',
            x: 50,
            y: 210,
            width: 400,
            height: 100,
            fontSize: 14,
            color: '#1f2937'
          },
          {
            id: 'section-4',
            type: 'text',
            content: 'LO Development Cycle:\nPlan → Design → Develop → Test → Deploy',
            x: 50,
            y: 320,
            width: 400,
            height: 70,
            fontSize: 14,
            color: '#7c3aed'
          }
        ]
      },
      presentation: [
        {
          id: '2-1',
          title: 'What is E-Learning?',
          content: 'E-Learning is the use of electronic devices and technologies to deliver educational content and instruction, enabling learning experiences beyond traditional classrooms.',
          type: 'title',
          bullets: [
            'Synchronous: Real-time interaction (live classes, webinars)',
            'Asynchronous: Self-paced learning (recorded videos, modules)',
            'Blended: Mix of online and face-to-face',
            'Mobile: Learning on smartphones and tablets'
          ]
        },
        {
          id: '2-2',
          title: 'E-Learning System Components',
          content: 'Complete e-learning systems include multiple integrated components.',
          type: 'content',
          bullets: [
            'Learning Management Systems (LMS): Organize and deliver courses',
            'Content Delivery Networks: Distribute multimedia content efficiently',
            'Collaboration Tools: Forums, chat, video conferencing',
            'Assessment Systems: Quizzes, assignments, tracking',
            'Analytics and Reporting: Track learner progress and performance'
          ]
        },
        {
          id: '2-3',
          title: 'What is a Learning Object?',
          content: 'A self-contained, reusable digital unit designed to teach one or more specific learning outcomes and can be used independently or combined with other learning objects.',
          type: 'content',
          bullets: [
            'Self-contained: Can stand alone without external context',
            'Reusable: Used across multiple courses and contexts',
            'Modular: Focused on single concept or skill',
            'Objectives-driven: Has clear learning goals',
            'Interoperable: Works across different systems'
          ]
        },
        {
          id: '2-4',
          title: 'Learning Object Development Process',
          content: 'Systematic approach to creating effective, reusable learning objects.',
          type: 'content',
          bullets: [
            'Plan: Define topic and audience',
            'Analyze: Research and gather requirements',
            'Design: Structure content and interactions',
            'Develop: Create content and multimedia',
            'Test: Validate functionality and learning effectiveness',
            'Deploy: Make available in repositories',
            'Evaluate: Gather feedback for improvements'
          ]
        },
        {
          id: '2-5',
          title: 'Key Characteristics of Learning Objects',
          content: 'Learning objects must possess essential qualities for educational effectiveness.',
          type: 'content',
          bullets: [
            'Reusability: Can be used in different courses and contexts',
            'Accessibility: Available to all learners, including those with disabilities',
            'Interoperability: Works with different LMS and platforms',
            'Durability: Remains relevant and functional over time',
            'Scalability: Can be used from individual to large-scale implementations'
          ]
        },
        {
          id: '2-6',
          title: 'LMS Platform Examples and Features',
          content: 'Various platforms support e-learning system implementation.',
          type: 'content',
          bullets: [
            'Moodle: Open-source, highly customizable',
            'Blackboard: Enterprise solution for institutions',
            'Canvas: User-friendly, modern interface',
            'Google Classroom: Simple, integrated with Google tools',
            'Common features: Course management, gradebook, communication, assessment'
          ]
        }
      ],
      mindMap: {
        id: 'mm-2',
        label: 'E-Learning Systems',
        children: [
          {
            id: 'mm-2-1',
            label: 'Learning Objects',
            children: [
              {
                id: 'mm-2-1-1',
                label: 'Characteristics',
                children: [
                  { id: 'mm-2-1-1-1', label: 'Reusable', children: [] },
                  { id: 'mm-2-1-1-2', label: 'Accessible', children: [] },
                  { id: 'mm-2-1-1-3', label: 'Interoperable', children: [] },
                  { id: 'mm-2-1-1-4', label: 'Durable', children: [] }
                ]
              },
              {
                id: 'mm-2-1-2',
                label: 'Components',
                children: [
                  { id: 'mm-2-1-2-1', label: 'Content', children: [] },
                  { id: 'mm-2-1-2-2', label: 'Objectives', children: [] },
                  { id: 'mm-2-1-2-3', label: 'Assessment', children: [] },
                  { id: 'mm-2-1-2-4', label: 'Metadata', children: [] }
                ]
              }
            ]
          },
          {
            id: 'mm-2-2',
            label: 'Development Process',
            children: [
              { id: 'mm-2-2-1', label: 'Planning', children: [] },
              { id: 'mm-2-2-2', label: 'Analysis', children: [] },
              { id: 'mm-2-2-3', label: 'Design', children: [] },
              { id: 'mm-2-2-4', label: 'Development', children: [] },
              { id: 'mm-2-2-5', label: 'Testing', children: [] },
              { id: 'mm-2-2-6', label: 'Deployment', children: [] }
            ]
          },
          {
            id: 'mm-2-3',
            label: 'E-Learning Types',
            children: [
              { id: 'mm-2-3-1', label: 'Synchronous', children: [] },
              { id: 'mm-2-3-2', label: 'Asynchronous', children: [] },
              { id: 'mm-2-3-3', label: 'Blended', children: [] },
              { id: 'mm-2-3-4', label: 'Mobile Learning', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-2-1',
        type: 'matching',
        title: 'Match E-Learning Concepts',
        description: 'Match terms with their accurate definitions',
        items: [
          { id: '1', question: 'LMS', correct: 'Learning Management System', options: ['Learning Management System', 'Learning Material Source', 'Learning Metric Scale', 'Learning Module Store'] },
          { id: '2', question: 'Reusability', correct: 'Ability to use in different contexts', options: ['Ability to use in different contexts', 'Ability to be resold', 'Ability to be reproduced', 'Ability to be compressed'] },
          { id: '3', question: 'Metadata', correct: 'Descriptive information about content', options: ['Large data sets', 'Descriptive information about content', 'Metal data format', 'Medical data'] },
          { id: '4', question: 'Synchronous Learning', correct: 'Real-time interaction', options: ['Real-time interaction', 'Self-paced learning', 'Recorded content', 'Offline access'] },
          { id: '5', question: 'SCORM', correct: 'Shareable Content Object Reference Model', options: ['Shareable Content Object Reference Model', 'Simple Course Outline Resource', 'System Compliance Object Report', 'Standardized Content Objective Reference'] }
        ]
      },
      practicalActivity: {
        id: 'prac-2-1',
        title: 'Analyze an E-Learning System',
        steps: [
          {
            id: 'step-1',
            title: 'LMS Exploration',
            description: 'Explore a Learning Management System',
            instructions: [
              'Choose an LMS (Moodle, Canvas, Google Classroom, etc.)',
              'Document the main features and tools',
              'Identify how courses are organized',
              'Note communication and assessment features',
              'Evaluate user interface and ease of use'
            ]
          },
          {
            id: 'step-2',
            title: 'Learning Object Evaluation',
            description: 'Find and analyze a learning object',
            instructions: [
              'Search educational repositories (MIT OpenCourseWare, etc.)',
              'Select a learning object',
              'Identify its components (content, objectives, assessment)',
              'Evaluate its reusability',
              'Assess how it could be improved'
            ]
          },
          {
            id: 'step-3',
            title: 'E-Learning Types Comparison',
            description: 'Compare different e-learning approaches',
            instructions: [
              'Find examples of synchronous e-learning',
              'Find examples of asynchronous e-learning',
              'Compare advantages and disadvantages',
              'Identify appropriate use cases for each',
              'Create a comparison matrix'
            ]
          }
        ]
      },
      summary: 'E-Learning systems deliver educational content electronically through integrated platforms and tools. Learning Objects are self-contained, reusable units with specific objectives. They possess key characteristics: reusability, accessibility, interoperability, and durability. The development process follows systematic steps from planning through evaluation. Understanding e-learning systems and learning objects is essential for modern educational implementation.'
    },
    quiz: {
      id: 'quiz-2',
      title: 'Topic 2 Quiz: E-Learning Systems',
      description: 'Evaluate your knowledge of e-learning and learning objects',
      questions: [
        {
          id: 'q1',
          question: 'What is an e-learning system?',
          options: ['A physical classroom', 'An electronic platform for delivering learning content', 'A type of textbook', 'A traditional school'],
          correctAnswer: 1,
          feedback: 'Correct! An e-learning system is an electronic platform.',
          explanation: 'E-learning systems use technology to deliver educational content and instruction.'
        },
        {
          id: 'q2',
          question: 'What defines a Learning Object?',
          options: ['A large textbook', 'A self-contained, reusable unit with specific learning objectives', 'A video only', 'A physical object'],
          correctAnswer: 1,
          feedback: 'Correct! A learning object is self-contained and reusable.',
          explanation: 'Learning objects are digital units designed to achieve specific learning outcomes.'
        },
        {
          id: 'q3',
          question: 'Which characteristic allows a learning object to be used in multiple courses?',
          options: ['Accessibility', 'Reusability', 'Interoperability', 'Durability'],
          correctAnswer: 1,
          feedback: 'Correct! Reusability enables use across different contexts.',
          explanation: 'Reusability is a key characteristic of well-designed learning objects.'
        },
        {
          id: 'q4',
          question: 'What is metadata in a learning object?',
          options: ['Large files', 'Descriptive information about the learning object', 'Metal data', 'The main content'],
          correctAnswer: 1,
          feedback: 'Correct! Metadata describes the learning object.',
          explanation: 'Metadata helps identify, locate, and use learning objects effectively.'
        },
        {
          id: 'q5',
          question: 'What is an LMS?',
          options: ['A type of software', 'Learning Management System for organizing online courses', 'A video player', 'A communication app'],
          correctAnswer: 1,
          feedback: 'Correct! LMS organizes and delivers online education.',
          explanation: 'Learning Management Systems centralize course delivery and student tracking.'
        },
        {
          id: 'q6',
          question: 'Which component is NOT typically part of a learning object?',
          options: ['Learning content', 'Assessment', 'Metadata', 'Physical materials'],
          correctAnswer: 3,
          feedback: 'Correct! Learning objects are digital.',
          explanation: 'Learning objects do not include physical materials.'
        },
        {
          id: 'q7',
          question: 'What does accessibility mean for learning objects?',
          options: [
            'Only for advanced users',
            'Available and usable by all learners including those with disabilities',
            'Expensive to access',
            'Restricted access'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Accessibility is universal usability.',
          explanation: 'Accessible learning objects accommodate all learners regardless of abilities.'
        },
        {
          id: 'q8',
          question: 'What is interoperability?',
          options: [
            'Ability to operate heavily',
            'Works across different platforms and systems',
            'Requires installation',
            'Cannot be moved'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Interoperability enables cross-platform use.',
          explanation: 'Interoperable learning objects work with various LMS and tools.'
        },
        {
          id: 'q9',
          question: 'Which is synchronous e-learning?',
          options: ['Self-paced learning', 'Real-time virtual classroom', 'Pre-recorded lectures', 'Self-study materials'],
          correctAnswer: 1,
          feedback: 'Correct! Synchronous learning is real-time.',
          explanation: 'Synchronous e-learning involves live interaction between participants.'
        },
        {
          id: 'q10',
          question: 'What makes a learning object durable?',
          options: [
            'Made of strong materials',
            'Remains functional and relevant over time',
            'Very expensive',
            'Never needs updating'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Durability ensures longevity and relevance.',
          explanation: 'Durable learning objects maintain their value and functionality over years.'
        }
      ]
    }
  }
];
