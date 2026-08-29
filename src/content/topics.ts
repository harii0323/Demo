import { Topic } from '@/types';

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
      'Explore the role of multimedia and internet technologies'
    ],
    content: {
      poster: {
        title: 'ICT & New Media Fundamentals',
        template: 'infographic',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'ICT = Information and Communication Technology',
            x: 50,
            y: 30,
            width: 400,
            height: 60,
            fontSize: 24,
            color: '#1e40af'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Components: Hardware, Software, Networking, Data, People',
            x: 50,
            y: 110,
            width: 400,
            height: 80,
            fontSize: 16,
            color: '#1f2937'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'New Media: Digital, Interactive, User-Generated, Mobile-First',
            x: 50,
            y: 210,
            width: 400,
            height: 80,
            fontSize: 16,
            color: '#1f2937'
          }
        ]
      },
      presentation: [
        {
          id: '1-1',
          title: 'Introduction to ICT',
          content: 'Information and Communication Technology encompasses all technologies used to handle information and facilitate communication.',
          type: 'title',
          bullets: ['Hardware: Computers, Servers, Networks', 'Software: Applications, Operating Systems', 'Networking: Internet, Intranet, Extranet']
        },
        {
          id: '1-2',
          title: 'Components of ICT',
          content: 'ICT consists of multiple interconnected components working together.',
          type: 'content',
          bullets: ['Hardware - Physical devices', 'Software - Programs and applications', 'Networking - Connection infrastructure', 'Data - Information stored and processed', 'People - Users and administrators']
        },
        {
          id: '1-3',
          title: 'What is New Media?',
          content: 'New Media refers to digital content and platforms that emphasize interactivity, user participation, and multimedia.',
          type: 'content',
          bullets: ['Digital: Exists in electronic form', 'Interactive: Users can participate', 'User-Generated: Content created by users', 'Multimedia: Combines text, image, audio, video', 'Mobile-Friendly: Accessible on various devices']
        },
        {
          id: '1-4',
          title: 'ICT vs Traditional Media',
          content: 'New Media has transformed how information is shared and consumed.',
          type: 'content',
          bullets: ['Traditional: One-way communication, Limited interactivity', 'New Media: Two-way communication, Highly interactive', 'Traditional: Fixed format, New Media: Flexible format', 'Traditional: Passive audience, New Media: Active participants']
        },
        {
          id: '1-5',
          title: 'Applications of ICT in Education',
          content: 'ICT has revolutionized learning and teaching methodologies.',
          type: 'content',
          bullets: ['E-Learning Platforms', 'Virtual Classrooms', 'Learning Management Systems', 'Digital Resources and Libraries', 'Online Assessments', 'Collaborative Tools']
        },
        {
          id: '1-6',
          title: 'Case Study: Digital Transformation in Schools',
          content: 'Real-world example of how ICT implementation improves educational outcomes.',
          type: 'content',
          bullets: ['School adopted LMS for course management and tracking student progress', 'Increased student engagement through interactive multimedia content', 'Teachers used digital collaboration tools for curriculum development', 'Results: 30% improvement in student performance, 25% increase in attendance', 'Challenges overcome: staff training, technical support, infrastructure upgrades']
        },
        {
          id: '1-7',
          title: 'Multimedia in Learning: Real Examples',
          content: 'How multimedia enhances the learning experience in different contexts.',
          type: 'content',
          bullets: ['Video tutorials for complex concepts (Chemistry experiments, Math visualizations)', 'Interactive simulations for practical training (Coding environments, Virtual labs)', 'Podcasts for flexible learning during commute or exercise', 'Infographics for quick comprehension of statistics and data', 'Animations for explaining processes and workflows']
        },
        {
          id: '1-8',
          title: 'ICT Infrastructure Requirements',
          content: 'Essential components needed for effective ICT implementation.',
          type: 'content',
          bullets: ['Reliable high-speed internet connectivity (Minimum 10 Mbps recommended)', 'Robust hardware ecosystem (Servers, workstations, mobile devices)', 'Scalable software solutions (Cloud platforms, LMS, collaboration tools)', 'Data security and privacy measures (Encryption, firewalls, access control)', 'Technical support and maintenance systems', 'Professional development for users']
        }
      ],
      mindMap: {
        id: 'mm-1',
        label: 'ICT & New Media',
        children: [
          {
            id: 'mm-1-1',
            label: 'Components of ICT',
            children: [
              { id: 'mm-1-1-1', label: 'Hardware', children: [] },
              { id: 'mm-1-1-2', label: 'Software', children: [] },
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
              { id: 'mm-1-2-4', label: 'Multimedia', children: [] }
            ]
          },
          {
            id: 'mm-1-3',
            label: 'Applications in Education',
            children: [
              { id: 'mm-1-3-1', label: 'E-Learning', children: [] },
              { id: 'mm-1-3-2', label: 'Virtual Classrooms', children: [] },
              { id: 'mm-1-3-3', label: 'LMS', children: [] },
              { id: 'mm-1-3-4', label: 'Digital Libraries', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-1-1',
        type: 'matching',
        title: 'Match ICT Components',
        description: 'Match each ICT component with its description',
        items: [
          { id: '1', question: 'Hardware', correct: 'Physical devices like computers and servers', options: ['Physical devices like computers and servers', 'Programs and applications', 'Connection infrastructure'] },
          { id: '2', question: 'Software', correct: 'Programs and applications', options: ['Physical devices like computers and servers', 'Programs and applications', 'Connection infrastructure'] },
          { id: '3', question: 'Networking', correct: 'Connection infrastructure', options: ['Physical devices like computers and servers', 'Programs and applications', 'Connection infrastructure'] }
        ]
      },
      practicalActivity: {
        id: 'prac-1-1',
        title: 'Identify ICT Examples',
        steps: [
          {
            id: 'step-1',
            title: 'List ICT Tools',
            description: 'Identify 5 ICT tools you use daily',
            instructions: ['Think of tools you use for work or study', 'List them with categories', 'Identify their components']
          },
          {
            id: 'step-2',
            title: 'Analyze New Media Usage',
            description: 'Document your new media consumption',
            instructions: ['Note the platforms you use', 'Identify interactive features', 'Categorize by type of content']
          }
        ]
      },
      summary: 'ICT encompasses all technologies for information handling and communication, including hardware, software, networking, data, and people. New Media represents digital, interactive, user-generated content that has transformed education through platforms like e-learning systems, virtual classrooms, and digital libraries.'
    },
    quiz: {
      id: 'quiz-1',
      title: 'Topic 1 Quiz: ICT and New Media',
      description: 'Test your understanding of ICT fundamentals and new media',
      questions: [
        {
          id: 'q1',
          question: 'What does ICT stand for?',
          options: ['Information and Communication Technology', 'Internet and Computer Technology', 'Interactive Computer Training', 'Integrated Communication Tools'],
          correctAnswer: 0,
          feedback: 'Correct! ICT stands for Information and Communication Technology.'
        },
        {
          id: 'q2',
          question: 'Which is NOT a component of ICT?',
          options: ['Hardware', 'Software', 'Culture', 'Networking'],
          correctAnswer: 2,
          feedback: 'Correct! Culture is not a component of ICT. The main components are Hardware, Software, Networking, Data, and People.'
        },
        {
          id: 'q3',
          question: 'What is the main characteristic of New Media?',
          options: ['One-way communication', 'Interactivity and user participation', 'Limited accessibility', 'Static content'],
          correctAnswer: 1,
          feedback: 'Correct! New Media is characterized by interactivity and user participation.'
        },
        {
          id: 'q4',
          question: 'Which is an example of new media?',
          options: ['Television', 'Radio', 'Social Media', 'Newspaper'],
          correctAnswer: 2,
          feedback: 'Correct! Social Media is an example of new media as it is digital, interactive, and user-generated.'
        },
        {
          id: 'q5',
          question: 'How has ICT changed education?',
          options: ['It has made education more expensive', 'It has enabled e-learning and virtual classrooms', 'It has reduced student engagement', 'It has eliminated the need for teachers'],
          correctAnswer: 1,
          feedback: 'Correct! ICT has enabled e-learning platforms, virtual classrooms, and new forms of student-teacher interaction.'
        },
        {
          id: 'q6',
          question: 'What is an advantage of using ICT in education?',
          options: ['Students cannot collaborate', 'Limited access to resources', 'Access to vast digital libraries and resources', 'Reduced interactivity'],
          correctAnswer: 2,
          feedback: 'Correct! One major advantage is access to vast digital libraries and educational resources.'
        },
        {
          id: 'q7',
          question: 'Which application of ICT allows students to learn without physical presence?',
          options: ['Traditional classroom', 'Library', 'E-Learning', 'Newspaper'],
          correctAnswer: 2,
          feedback: 'Correct! E-Learning allows students to learn remotely without being physically present.'
        },
        {
          id: 'q8',
          question: 'What role does the internet play in ICT?',
          options: ['It has no role', 'It provides networking infrastructure for communication', 'It is only for entertainment', 'It replaces all other technologies'],
          correctAnswer: 1,
          feedback: 'Correct! The internet provides essential networking infrastructure for ICT systems.'
        },
        {
          id: 'q9',
          question: 'Which is a characteristic of multimedia?',
          options: ['Uses only text', 'Combines multiple types of content (text, audio, video, images)', 'Is only for entertainment', 'Cannot be edited'],
          correctAnswer: 1,
          feedback: 'Correct! Multimedia combines text, audio, video, and images to present information in multiple formats.'
        },
        {
          id: 'q10',
          question: 'How do users interact with New Media?',
          options: ['Only passively watching', 'Actively creating, sharing, and commenting on content', 'Not at all', 'Only reading text'],
          correctAnswer: 1,
          feedback: 'Correct! Users actively participate in New Media by creating, sharing, and commenting on content.'
        },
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
          options: ['New media is always free', 'New media allows user interaction and participation', 'New media has no advertisements', 'New media is only for entertainment'],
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
          options: ['It makes education more expensive', 'It reduces student engagement', 'It enhances understanding through multiple sensory inputs', 'It eliminates the need for textbooks'],
          correctAnswer: 2,
          feedback: 'Correct! Multimedia enhances learning by combining text, images, audio, and video.'
        },
        {
          id: 'q15',
          question: 'Which of the following is a component of ICT infrastructure?',
          options: ['Student motivation', 'Network cabling and routers', 'Teacher experience', 'Classroom furniture'],
          correctAnswer: 1,
          feedback: 'Correct! Network infrastructure including cabling and routers is a critical ICT component.'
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
      'Recognize key characteristics and components of learning objects'
    ],
    content: {
      poster: {
        title: 'E-Learning and Learning Objects',
        template: 'educational',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'E-Learning: Electronic delivery of learning content and instruction',
            x: 50,
            y: 30,
            width: 400,
            height: 60,
            fontSize: 22,
            color: '#16a34a'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Learning Object: Reusable, self-contained unit of learning with specific objectives',
            x: 50,
            y: 110,
            width: 400,
            height: 80,
            fontSize: 18,
            color: '#15803d'
          }
        ]
      },
      presentation: [
        {
          id: '2-1',
          title: 'What is E-Learning?',
          content: 'E-Learning is the use of electronic devices and applications to deliver learning content and instruction.',
          type: 'title',
          bullets: ['Synchronous: Real-time interaction', 'Asynchronous: Self-paced learning', 'Blended: Mix of both approaches']
        },
        {
          id: '2-2',
          title: 'E-Learning Systems',
          content: 'Platforms that support online education delivery and management.',
          type: 'content',
          bullets: ['Learning Management Systems (LMS)', 'Content Delivery Networks', 'Collaboration Tools', 'Assessment Systems', 'Analytics and Reporting']
        },
        {
          id: '2-3',
          title: 'What is a Learning Object?',
          content: 'A self-contained, reusable unit of learning designed to achieve a specific learning objective.',
          type: 'content',
          bullets: ['Self-contained: Can be used independently', 'Reusable: Can be used in multiple contexts', 'Modular: Small, focused units', 'Has metadata: Descriptive information attached']
        },
        {
          id: '2-4',
          title: 'Learning Object Development',
          content: 'A systematic process for creating effective learning objects.',
          type: 'content',
          bullets: ['Step 1: Define learning objectives', 'Step 2: Analyze target audience', 'Step 3: Design structure and content', 'Step 4: Develop multimedia elements', 'Step 5: Add interactivity and assessment', 'Step 6: Tag with metadata', 'Step 7: Test and validate']
        },
        {
          id: '2-5',
          title: 'Key Characteristics',
          content: 'Learning objects must possess these essential qualities.',
          type: 'content',
          bullets: ['Reusability: Use in different contexts', 'Accessibility: Available to all learners', 'Interoperability: Works across platforms', 'Durability: Remains functional over time']
        },
        {
          id: '2-6',
          title: 'Case Study: Corporate Learning Object',
          content: 'Example of reusable learning object in professional training context.',
          type: 'content',
          bullets: ['Company created standardized "Software Security Module" for all employees', 'Module reused across departments and training programs', 'Compatible with multiple LMS platforms (Canvas, Blackboard, Moodle)', 'Updated quarterly with latest security practices and threats', 'Success: 89% employee completion rate, reduced security incidents by 40%', 'Cost savings: Amortized development across 5000+ employees']
        },
        {
          id: '2-7',
          title: 'E-Learning Benefits & Challenges',
          content: 'Understanding the advantages and obstacles in e-learning implementation.',
          type: 'content',
          bullets: ['Benefits: Flexibility, Cost-effective at scale, Personalized pacing, Global accessibility, 24/7 availability', 'Challenges: Technical requirements, Digital divide, Self-discipline required, Less personal interaction', 'Solutions: Hybrid models, Support systems, Community engagement, Structured schedules']
        },
        {
          id: '2-8',
          title: 'LMS Platform Comparison',
          content: 'Key features and differences between popular learning management systems.',
          type: 'content',
          bullets: ['Canvas: User-friendly, Good mobile support, Excellent analytics, Ideal for institutions', 'Blackboard: Enterprise-level, Robust gradebook, Advanced reporting, High cost', 'Moodle: Open-source, Highly customizable, Large community, Requires technical expertise', 'Google Classroom: Simple, Free, Good for K-12, Limited assessment tools']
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
              { id: 'mm-2-2-2', label: 'Design', children: [] },
              { id: 'mm-2-2-3', label: 'Development', children: [] },
              { id: 'mm-2-2-4', label: 'Testing', children: [] },
              { id: 'mm-2-2-5', label: 'Deployment', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-2-1',
        type: 'matching',
        title: 'Match E-Learning Concepts',
        description: 'Match terms with their definitions',
        items: [
          { id: '1', question: 'LMS', correct: 'Learning Management System', options: ['Learning Management System', 'Learning Material Source', 'Learning Metric Scale'] },
          { id: '2', question: 'Reusability', correct: 'Ability to use in different contexts', options: ['Ability to use in different contexts', 'Ability to be resold', 'Ability to be reproduced'] },
          { id: '3', question: 'Metadata', correct: 'Descriptive information about content', options: ['Large data sets', 'Descriptive information about content', 'Metal data format'] }
        ]
      },
      practicalActivity: {
        id: 'prac-2-1',
        title: 'Analyze a Learning Object',
        steps: [
          {
            id: 'step-1',
            title: 'Identify Components',
            description: 'Find a learning object and identify its components',
            instructions: ['Locate learning content', 'Identify stated objectives', 'Find assessment elements', 'Note metadata']
          },
          {
            id: 'step-2',
            title: 'Evaluate Characteristics',
            description: 'Assess the learning object quality',
            instructions: ['Check if reusable', 'Test accessibility', 'Verify interoperability', 'Assess durability']
          }
        ]
      },
      summary: 'E-Learning systems deliver educational content electronically through platforms and tools. Learning Objects are self-contained, reusable units with specific objectives. They are designed with key characteristics: reusability, accessibility, interoperability, and durability. The development process follows systematic steps from planning through deployment.'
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
          feedback: 'Correct! An e-learning system is an electronic platform for delivering educational content and instruction.'
        },
        {
          id: 'q2',
          question: 'What defines a Learning Object?',
          options: ['A large textbook', 'A self-contained, reusable unit with specific learning objectives', 'A video only', 'A physical object'],
          correctAnswer: 1,
          feedback: 'Correct! A learning object is self-contained, reusable, and designed to achieve specific learning objectives.'
        },
        {
          id: 'q3',
          question: 'Which characteristic allows a learning object to be used in multiple courses?',
          options: ['Accessibility', 'Reusability', 'Interoperability', 'Durability'],
          correctAnswer: 1,
          feedback: 'Correct! Reusability allows a learning object to be used in different educational contexts and courses.'
        },
        {
          id: 'q4',
          question: 'What is metadata in a learning object?',
          options: ['Large files', 'Descriptive information about the learning object', 'Metal data', 'The main content'],
          correctAnswer: 1,
          feedback: 'Correct! Metadata is descriptive information that helps identify and locate learning objects.'
        },
        {
          id: 'q5',
          question: 'What is the first step in learning object development?',
          options: ['Create multimedia', 'Design structure', 'Define learning objectives', 'Test the object'],
          correctAnswer: 2,
          feedback: 'Correct! Defining clear learning objectives is the first step in developing effective learning objects.'
        },
        {
          id: 'q6',
          question: 'Which component is NOT typically part of a learning object?',
          options: ['Learning content', 'Assessment', 'Metadata', 'Physical materials'],
          correctAnswer: 3,
          feedback: 'Correct! Learning objects are digital and do not include physical materials.'
        },
        {
          id: 'q7',
          question: 'What does accessibility mean for learning objects?',
          options: ['Only for advanced users', 'Available and usable by all learners including those with disabilities', 'Expensive to access', 'Restricted access only'],
          correctAnswer: 1,
          feedback: 'Correct! Accessibility means learning objects are usable by all learners, including those with disabilities.'
        },
        {
          id: 'q8',
          question: 'What is interoperability in learning objects?',
          options: ['Ability to operate heavily', 'Works across different platforms and systems', 'Requires installation', 'Cannot be moved'],
          correctAnswer: 1,
          feedback: 'Correct! Interoperability means learning objects can work across different platforms and LMS systems.'
        },
        {
          id: 'q9',
          question: 'Which is a synchronous e-learning approach?',
          options: ['Self-paced learning', 'Real-time virtual classroom', 'Pre-recorded lectures', 'Self-study materials'],
          correctAnswer: 1,
          feedback: 'Correct! Synchronous learning involves real-time interaction like virtual classrooms.'
        },
        {
          id: 'q10',
          question: 'What makes a learning object durable?',
          options: ['Made of strong materials', 'Remains functional and relevant over time', 'Very expensive', 'Never needs updating'],
          correctAnswer: 1,
          feedback: 'Correct! Durability means learning objects maintain functionality and relevance over extended periods.'
        }
      ]
    }
  },

  // Topic 3: Characteristics and Components
  {
    id: 3,
    number: 3,
    title: 'Characteristics & Components of Learning Objects',
    description: 'Deep dive into the essential characteristics and typical components of learning objects',
    color: 'bg-purple-500',
    icon: '⚙️',
    objectives: [
      'Understand the 7 key characteristics of learning objects',
      'Identify typical components of learning objects',
      'Apply characteristics to evaluate learning objects',
      'Design learning objects with proper components'
    ],
    content: {
      poster: {
        title: 'Learning Object Characteristics & Components',
        template: 'infographic',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'The 7 Key Characteristics',
            x: 50,
            y: 30,
            width: 400,
            height: 50,
            fontSize: 20,
            color: '#7c3aed'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Reusability • Accessibility • Interoperability • Durability • Modularity • Granularity • Discoverability',
            x: 50,
            y: 90,
            width: 400,
            height: 80,
            fontSize: 13,
            color: '#1f2937'
          }
        ]
      },
      presentation: [
        {
          id: '3-1',
          title: 'Reusability',
          content: 'Learning objects can be used in multiple learning contexts and courses.',
          type: 'content',
          bullets: ['Independent use', 'Different subject areas', 'Multiple educational levels', 'Various delivery methods', 'Cost-effective']
        },
        {
          id: '3-2',
          title: 'Accessibility',
          content: 'Learning objects are designed to be accessible to all learners.',
          type: 'content',
          bullets: ['Multiple formats', 'WCAG compliance', 'Support for assistive technologies', 'Multiple language options', 'Various learning styles']
        },
        {
          id: '3-3',
          title: 'Interoperability',
          content: 'Learning objects work across different platforms and systems.',
          type: 'content',
          bullets: ['Standard formats (SCORM, IMS)', 'Platform independent', 'System compatibility', 'Easy integration', 'Data portability']
        },
        {
          id: '3-4',
          title: 'Durability & Modularity',
          content: 'Learning objects remain functional and are self-contained units.',
          type: 'content',
          bullets: ['Long lifespan', 'Not dependent on external systems', 'Can be updated independently', 'Small, focused units', 'Logical divisions']
        },
        {
          id: '3-5',
          title: 'Granularity & Discoverability',
          content: 'Learning objects have appropriate scope and are easy to find.',
          type: 'content',
          bullets: ['Appropriate size', 'Completeness', 'Clear metadata', 'Searchable tags', 'Organized catalogs']
        },
        {
          id: '3-6',
          title: 'Typical Components',
          content: 'All learning objects should contain these key components.',
          type: 'content',
          bullets: ['Learning Content', 'Learning Objectives', 'Activities & Interactivity', 'Assessment & Feedback', 'Metadata', 'Multimedia Resources', 'References']
        },
        {
          id: '3-7',
          title: 'SCORM & IMS Standards',
          content: 'Industry standards for interoperability and reusability.',
          type: 'content',
          bullets: ['SCORM: Sharable Content Object Reference Model', 'Enables content exchange between different LMS', 'SCORM packages contain manifest files and content', 'IMS: Instructional Management Systems Global Learning Consortium', 'IMS standards cover metadata, content packaging, and assessment', 'Compliance ensures portability and long-term usability']
        },
        {
          id: '3-8',
          title: 'Real-World Example: Metadata Importance',
          content: 'How proper metadata enables discoverability and reuse.',
          type: 'content',
          bullets: ['University library has 5000+ learning objects in repository', 'Poor metadata: Objects difficult to find, low reuse rate (2%)', 'After implementing Dublin Core metadata standard: Easy discovery, reuse rate increased to 45%', 'Metadata included: Title, Creator, Subject, Description, Format, Language', 'Result: Significant cost savings by avoiding duplicate object development']
        }
      ],
      mindMap: {
        id: 'mm-3',
        label: 'Learning Object Components',
        children: [
          {
            id: 'mm-3-1',
            label: '7 Characteristics',
            children: [
              { id: 'mm-3-1-1', label: 'Reusability', children: [] },
              { id: 'mm-3-1-2', label: 'Accessibility', children: [] },
              { id: 'mm-3-1-3', label: 'Interoperability', children: [] },
              { id: 'mm-3-1-4', label: 'Durability', children: [] },
              { id: 'mm-3-1-5', label: 'Modularity', children: [] },
              { id: 'mm-3-1-6', label: 'Granularity', children: [] },
              { id: 'mm-3-1-7', label: 'Discoverability', children: [] }
            ]
          },
          {
            id: 'mm-3-2',
            label: 'Components',
            children: [
              { id: 'mm-3-2-1', label: 'Content', children: [] },
              { id: 'mm-3-2-2', label: 'Objectives', children: [] },
              { id: 'mm-3-2-3', label: 'Activities', children: [] },
              { id: 'mm-3-2-4', label: 'Assessment', children: [] },
              { id: 'mm-3-2-5', label: 'Metadata', children: [] },
              { id: 'mm-3-2-6', label: 'Multimedia', children: [] },
              { id: 'mm-3-2-7', label: 'References', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-3-1',
        type: 'dragdrop',
        title: 'Match Characteristics to Descriptions',
        description: 'Drag and match each characteristic with its correct description',
        items: [
          {
            id: '1',
            question: 'Reusability',
            correct: 'Can be used in different learning contexts',
            options: ['Can be used in different learning contexts', 'Works across platforms', 'Appropriate size and scope']
          },
          {
            id: '2',
            question: 'Interoperability',
            correct: 'Works across different platforms and systems',
            options: ['Can be used in different learning contexts', 'Works across platforms', 'Appropriate size and scope']
          },
          {
            id: '3',
            question: 'Granularity',
            correct: 'Appropriate size and scope',
            options: ['Can be used in different learning contexts', 'Works across platforms', 'Appropriate size and scope']
          }
        ]
      },
      practicalActivity: {
        id: 'prac-3-1',
        title: 'Evaluate Learning Object Quality',
        steps: [
          {
            id: 'step-1',
            title: 'Assess Characteristics',
            description: 'Evaluate each of the 7 characteristics',
            instructions: ['Rate Reusability (1-5)', 'Rate Accessibility (1-5)', 'Rate Interoperability (1-5)', 'Rate Durability (1-5)', 'Rate Modularity (1-5)', 'Rate Granularity (1-5)', 'Rate Discoverability (1-5)']
          },
          {
            id: 'step-2',
            title: 'Verify Components',
            description: 'Check if all required components are present',
            instructions: ['Check for learning content', 'Verify learning objectives', 'Find activities', 'Verify assessment', 'Check metadata', 'Check multimedia', 'Verify references']
          }
        ]
      },
      summary: 'Learning objects are characterized by 7 key properties: reusability, accessibility, interoperability, durability, modularity, granularity, and discoverability. They must contain essential components: learning content, objectives, activities, assessment, metadata, multimedia resources, and references. These characteristics and components ensure learning objects are effective, flexible, and maintainable educational resources.'
    },
    quiz: {
      id: 'quiz-3',
      title: 'Topic 3 Quiz: Characteristics & Components',
      description: 'Test your knowledge of learning object qualities',
      questions: [
        {
          id: 'q1',
          question: 'How many key characteristics should a learning object have?',
          options: ['5', '7', '10', '3'],
          correctAnswer: 1,
          feedback: 'Correct! Learning objects have 7 key characteristics: Reusability, Accessibility, Interoperability, Durability, Modularity, Granularity, and Discoverability.'
        },
        {
          id: 'q2',
          question: 'What does modularity mean?',
          options: ['Not important', 'The learning object is self-contained and independent', 'Large and comprehensive', 'Can only be used once'],
          correctAnswer: 1,
          feedback: 'Correct! Modularity means the learning object is a self-contained, independent unit.'
        },
        {
          id: 'q3',
          question: 'What is granularity?',
          options: ['The quality of being detailed', 'The appropriate size and scope of the learning object', 'The difficulty level', 'The price'],
          correctAnswer: 1,
          feedback: 'Correct! Granularity refers to the appropriate size and scope - not too large, not too small.'
        },
        {
          id: 'q4',
          question: 'Which component describes what learners should achieve?',
          options: ['Learning Content', 'Learning Objectives', 'Assessment', 'Metadata'],
          correctAnswer: 1,
          feedback: 'Correct! Learning Objectives define what learners should be able to do after completing the object.'
        },
        {
          id: 'q5',
          question: 'What is the purpose of metadata?',
          options: ['Store large files', 'Describe and facilitate discovery of learning objects', 'Create multimedia', 'Teach students'],
          correctAnswer: 1,
          feedback: 'Correct! Metadata provides descriptive information that helps identify, locate, and use learning objects.'
        },
        {
          id: 'q6',
          question: 'Which standard ensures interoperability?',
          options: ['JPEG', 'SCORM', 'HTML', 'PDF'],
          correctAnswer: 1,
          feedback: 'Correct! SCORM and IMS are standards that ensure learning objects work across different systems.'
        },
        {
          id: 'q7',
          question: 'What does accessibility mean?',
          options: ['Expensive to access', 'Only for computer labs', 'Usable by all learners including those with disabilities', 'Available only in English'],
          correctAnswer: 2,
          feedback: 'Correct! Accessibility means learning objects are designed for use by all learners, regardless of abilities.'
        },
        {
          id: 'q8',
          question: 'Which is a typical component of learning objects?',
          options: ['Physical equipment', 'Teacher salary', 'Activities and interactivity', 'Building infrastructure'],
          correctAnswer: 2,
          feedback: 'Correct! Activities and interactivity are essential components that engage learners.'
        },
        {
          id: 'q9',
          question: 'What makes a learning object durable?',
          options: ['Made of plastic', 'Remains valid and useful over time', 'Heavy and strong', 'Cannot be changed'],
          correctAnswer: 1,
          feedback: 'Correct! Durability means the learning object remains relevant and functional over extended periods.'
        },
        {
          id: 'q10',
          question: 'How should assessment be integrated into a learning object?',
          options: ['Only at the end', 'Never', 'Throughout the learning experience with feedback', 'Optional'],
          correctAnswer: 2,
          feedback: 'Correct! Assessment should be integrated throughout the learning object with immediate feedback to learners.'
        }
      ]
    }
  },

  // Topic 4: Hands-on Development
  {
    id: 4,
    number: 4,
    title: 'Hands-on: Learning Object Development',
    description: 'Practical experience creating and developing your own learning objects',
    color: 'bg-red-500',
    icon: '🛠️',
    objectives: [
      'Apply the 10-step development process',
      'Create a complete learning object',
      'Test and validate your learning object',
      'Publish and reuse learning objects'
    ],
    content: {
      poster: {
        title: '10-Step Learning Object Development Process',
        template: 'process',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'Step 1: Select Topic → Step 2: Define Objectives → Step 3: Collect Resources → Step 4: Create Content → Step 5: Add Multimedia → Step 6: Design Activity → Step 7: Add Assessment → Step 8: Add Metadata → Step 9: Test → Step 10: Publish',
            x: 30,
            y: 50,
            width: 450,
            height: 100,
            fontSize: 12,
            color: '#1f2937'
          }
        ]
      },
      presentation: [
        {
          id: '4-1',
          title: 'The 10-Step Process',
          content: 'A systematic approach to developing effective learning objects.',
          type: 'title',
          bullets: ['Step 1-3: Planning and preparation', 'Step 4-6: Content and activity development', 'Step 7-8: Assessment and documentation', 'Step 9-10: Testing and deployment']
        },
        {
          id: '4-2',
          title: 'Steps 1-3: Planning',
          content: 'Start with careful planning and research.',
          type: 'content',
          bullets: ['Step 1: Select a learning topic', 'Step 2: Define clear learning objectives', 'Step 3: Collect relevant learning resources']
        },
        {
          id: '4-3',
          title: 'Steps 4-6: Development',
          content: 'Create engaging learning content and activities.',
          type: 'content',
          bullets: ['Step 4: Create the learning content', 'Step 5: Add multimedia elements', 'Step 6: Design learner activities']
        },
        {
          id: '4-4',
          title: 'Steps 7-8: Assessment & Metadata',
          content: 'Add assessment and documentation.',
          type: 'content',
          bullets: ['Step 7: Add assessment tools and quizzes', 'Step 8: Add metadata and descriptions']
        },
        {
          id: '4-5',
          title: 'Steps 9-10: Testing & Publishing',
          content: 'Validate and deploy your learning object.',
          type: 'content',
          bullets: ['Step 9: Test the learning object thoroughly', 'Step 10: Publish and make available for reuse']
        },
        {
          id: '4-6',
          title: 'Step 2 Deep Dive: Learning Objectives',
          content: 'Mastering the crucial skill of writing effective learning objectives.',
          type: 'content',
          bullets: ['Use SMART criteria: Specific, Measurable, Achievable, Relevant, Time-bound', 'Bloom\'s Taxonomy: Remember, Understand, Apply, Analyze, Evaluate, Create', 'Bad example: "Students will learn about photosynthesis"', 'Good example: "Students will be able to explain the 3 stages of photosynthesis and identify energy transformation in each stage"', 'Writing quality objectives ensures assessment and content alignment']
        },
        {
          id: '4-7',
          title: 'Step 5 & 6: Multimedia & Interactivity',
          content: 'Creating engaging learning experiences through multimedia integration.',
          type: 'content',
          bullets: ['Video: Complex concepts, demonstrations, interviews (5-10 min optimal)', 'Animations: Abstract ideas, processes, transformations', 'Interactive simulations: Hands-on practice, safe experimentation', 'Quizzes: Knowledge checks, self-assessment throughout content', 'Case studies: Real-world application, problem-solving practice', 'Balance: Don\'t overload - multimedia should support, not distract']
        },
        {
          id: '4-8',
          title: 'Case Study: Successful Learning Object Project',
          content: 'Real-world example of following the 10-step process effectively.',
          type: 'content',
          bullets: ['Project: Corporate software training module for 500+ employees', 'Timeline: 8 weeks from planning to deployment', 'Step 1-2: Selected Excel for finance dept, clear skill objectives', 'Step 4-5: Created 20 short videos (2-5 min each), 50+ interactive practice files', 'Step 7: Built 3-level assessment with immediate feedback', 'Result: 92% completion rate, 85% average score, 30% faster than traditional training', 'Cost savings: $50,000+ vs. hiring external trainers']
        },
        {
          id: '4-9',
          title: 'Quality Assurance & Testing Checklist',
          content: 'Critical elements to verify in Step 9 testing phase.',
          type: 'content',
          bullets: ['Content accuracy: Fact-check all information', 'Link functionality: All links work correctly', 'Media playback: Videos, audio, animations play properly', 'Cross-browser: Test on Chrome, Firefox, Safari, Edge', 'Mobile responsiveness: Works on tablets and phones', 'Accessibility: WCAG compliance, alt text, captions', 'Performance: Load time < 3 seconds, smooth interactions', 'User experience: Intuitive navigation, clear instructions']
        }
      ],
      mindMap: {
        id: 'mm-4',
        label: 'LO Development',
        children: [
          {
            id: 'mm-4-1',
            label: 'Planning (1-3)',
            children: [
              { id: 'mm-4-1-1', label: 'Select Topic', children: [] },
              { id: 'mm-4-1-2', label: 'Define Objectives', children: [] },
              { id: 'mm-4-1-3', label: 'Collect Resources', children: [] }
            ]
          },
          {
            id: 'mm-4-2',
            label: 'Development (4-6)',
            children: [
              { id: 'mm-4-2-1', label: 'Create Content', children: [] },
              { id: 'mm-4-2-2', label: 'Add Multimedia', children: [] },
              { id: 'mm-4-2-3', label: 'Design Activity', children: [] }
            ]
          },
          {
            id: 'mm-4-3',
            label: 'Assessment (7-8)',
            children: [
              { id: 'mm-4-3-1', label: 'Add Assessment', children: [] },
              { id: 'mm-4-3-2', label: 'Add Metadata', children: [] }
            ]
          },
          {
            id: 'mm-4-4',
            label: 'Deployment (9-10)',
            children: [
              { id: 'mm-4-4-1', label: 'Test', children: [] },
              { id: 'mm-4-4-2', label: 'Publish', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-4-1',
        type: 'fillblank',
        title: 'Complete the Development Process',
        description: 'Fill in the missing steps in the learning object development process',
        items: [
          {
            id: '1',
            question: 'Step 1: __________ a learning topic',
            correct: 'Select',
            options: ['Select', 'Create', 'Delete', 'Analyze']
          },
          {
            id: '2',
            question: 'Step 2: Define __________ learning objectives',
            correct: 'clear',
            options: ['clear', 'unclear', 'optional', 'hidden']
          },
          {
            id: '3',
            question: 'Step 5: Add __________ elements',
            correct: 'multimedia',
            options: ['multimedia', 'text', 'numbers', 'symbols']
          }
        ]
      },
      practicalActivity: {
        id: 'prac-4-1',
        title: 'Create Your First Learning Object',
        steps: [
          {
            id: 'step-1',
            title: 'Steps 1-3: Planning',
            description: 'Select a topic and plan your learning object',
            instructions: ['Choose a topic you want to teach', 'Write 3-5 clear learning objectives', 'List 5-10 resources you will use']
          },
          {
            id: 'step-2',
            title: 'Steps 4-6: Development',
            description: 'Create content and activities',
            instructions: ['Write the learning content (300-500 words)', 'Plan multimedia (images, videos)', 'Design 1-2 interactive activities']
          },
          {
            id: 'step-3',
            title: 'Steps 7-8: Assessment & Metadata',
            description: 'Add assessment and documentation',
            instructions: ['Create 5 multiple-choice questions', 'Write metadata fields', 'Add descriptive tags']
          },
          {
            id: 'step-4',
            title: 'Steps 9-10: Testing & Publishing',
            description: 'Test and finalize your object',
            instructions: ['Test all links and content', 'Review for accuracy', 'Verify metadata completeness', 'Mark as ready to publish']
          }
        ]
      },
      summary: 'The 10-step learning object development process provides a systematic approach: (1) Select topic, (2) Define objectives, (3) Collect resources, (4) Create content, (5) Add multimedia, (6) Design activity, (7) Add assessment, (8) Add metadata, (9) Test thoroughly, and (10) Publish. Following this process ensures high-quality, reusable learning objects.'
    },
    quiz: {
      id: 'quiz-4',
      title: 'Topic 4 Quiz: LO Development',
      description: 'Test your knowledge of the development process',
      questions: [
        {
          id: 'q1',
          question: 'How many steps are in the learning object development process?',
          options: ['5', '7', '10', '15'],
          correctAnswer: 2,
          feedback: 'Correct! The process consists of 10 steps from topic selection to publication.'
        },
        {
          id: 'q2',
          question: 'What is the FIRST step in developing a learning object?',
          options: ['Create multimedia', 'Select a learning topic', 'Add assessment', 'Collect resources'],
          correctAnswer: 1,
          feedback: 'Correct! The first step is to select an appropriate learning topic.'
        },
        {
          id: 'q3',
          question: 'When should you define learning objectives?',
          options: ['Last step', 'After creating content', 'Second step (after topic selection)', 'Optional'],
          correctAnswer: 2,
          feedback: 'Correct! Learning objectives should be defined early in the process to guide content development.'
        },
        {
          id: 'q4',
          question: 'What should be added in Step 5?',
          options: ['Assessment', 'Metadata', 'Multimedia elements', 'Learning objectives'],
          correctAnswer: 2,
          feedback: 'Correct! Step 5 involves adding multimedia elements like images, videos, and animations.'
        },
        {
          id: 'q5',
          question: 'At which step do you include metadata?',
          options: ['Step 3', 'Step 5', 'Step 8', 'Step 10'],
          correctAnswer: 2,
          feedback: 'Correct! Step 8 involves adding metadata that describes and documents the learning object.'
        },
        {
          id: 'q6',
          question: 'Why is testing important in Step 9?',
          options: ['It is not important', 'To ensure quality and functionality', 'To add more content', 'To make it more expensive'],
          correctAnswer: 1,
          feedback: 'Correct! Testing ensures the learning object functions properly and meets quality standards.'
        },
        {
          id: 'q7',
          question: 'What makes a learning object ready for reuse after publication?',
          options: ['It is never reusable', 'Well-designed modularity and clear metadata', 'Only if it is free', 'If it is complex'],
          correctAnswer: 1,
          feedback: 'Correct! Proper modularity and complete metadata make learning objects easily discoverable and reusable.'
        },
        {
          id: 'q8',
          question: 'In which step do you collect learning resources?',
          options: ['Step 1', 'Step 3', 'Step 5', 'Step 7'],
          correctAnswer: 1,
          feedback: 'Correct! Step 3 is when you collect relevant resources that will support your learning object.'
        },
        {
          id: 'q9',
          question: 'What should you verify during testing?',
          options: ['Only the content', 'All functionality, links, interactions, and technical aspects', 'Only the assessment', 'Only the graphics'],
          correctAnswer: 1,
          feedback: 'Correct! Testing should verify all aspects: content, functionality, interactivity, assessment, and technical compatibility.'
        },
        {
          id: 'q10',
          question: 'How do you ensure your learning object remains durable?',
          options: ['Make it very large', 'Use standard formats and regularly update it', 'Make it complex', 'Never change it'],
          correctAnswer: 1,
          feedback: 'Correct! Using standards and keeping content updated ensures learning objects remain valid and useful.'
        }
      ]
    }
  },

  // Topic 5: Practical Learning Object Development
  {
    id: 5,
    number: 5,
    title: 'Hands-on: Practical LO Development & Evaluation',
    description: 'Develop a complete learning object and evaluate its effectiveness',
    color: 'bg-yellow-500',
    icon: '📋',
    objectives: [
      'Create a comprehensive learning object with all components',
      'Apply evaluation criteria to your work',
      'Provide and receive peer feedback',
      'Refine and improve your learning object'
    ],
    content: {
      poster: {
        title: 'Learning Object Evaluation Checklist',
        template: 'checklist',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'Content Quality: Accuracy • Completeness • Clarity',
            x: 50,
            y: 30,
            width: 400,
            height: 50,
            fontSize: 14,
            color: '#1f2937'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Pedagogical: Objectives • Activities • Assessment • Feedback',
            x: 50,
            y: 90,
            width: 400,
            height: 50,
            fontSize: 14,
            color: '#1f2937'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'Technical: Interactivity • Multimedia • Accessibility • Compatibility',
            x: 50,
            y: 150,
            width: 400,
            height: 50,
            fontSize: 14,
            color: '#1f2937'
          }
        ]
      },
      presentation: [
        {
          id: '5-1',
          title: 'Evaluation Criteria Overview',
          content: 'Comprehensive evaluation framework for learning objects.',
          type: 'title',
          bullets: ['Content Quality', 'Pedagogical Effectiveness', 'Technical Quality', 'Usability and Accessibility']
        },
        {
          id: '5-2',
          title: 'Content Quality Evaluation',
          content: 'Assessing the accuracy and completeness of content.',
          type: 'content',
          bullets: ['Accuracy: Information is correct', 'Completeness: All topics covered', 'Clarity: Easy to understand', 'Relevance: Aligned with objectives', 'Currency: Up-to-date information']
        },
        {
          id: '5-3',
          title: 'Pedagogical Evaluation',
          content: 'Assessing learning effectiveness and instructional design.',
          type: 'content',
          bullets: ['Clear Learning Objectives', 'Appropriate Activities', 'Effective Assessment', 'Immediate Feedback', 'Appropriate Difficulty']
        },
        {
          id: '5-4',
          title: 'Technical Quality',
          content: 'Assessing technical implementation and functionality.',
          type: 'content',
          bullets: ['Functionality Works correctly', 'Performance: Fast loading', 'Compatibility: Multiple platforms', 'Accessibility: WCAG compliant', 'Interactivity: User engagement']
        },
        {
          id: '5-5',
          title: 'Usability & Accessibility',
          content: 'Assessing ease of use and access for all learners.',
          type: 'content',
          bullets: ['Intuitive Navigation', 'Clear Instructions', 'Multiple Formats', 'Support for Disabilities', 'Mobile Friendly']
        },
        {
          id: '5-6',
          title: 'Revision and Improvement',
          content: 'Process for refining your learning object.',
          type: 'content',
          bullets: ['Collect feedback', 'Identify issues', 'Prioritize improvements', 'Make revisions', 'Test changes', 'Document updates']
        },
        {
          id: '5-7',
          title: 'Quantitative Evaluation Metrics',
          content: 'Objective measures to assess learning object effectiveness.',
          type: 'content',
          bullets: ['Completion rate: % of learners who finish the object', 'Time on task: Average minutes spent (compare to expected)', 'Quiz pass rate: % achieving passing score (target: >80%)', 'Error rate: Frequency of mistakes in activities', 'Reattempt rate: How often learners retry activities', 'Dropout rate: When learners abandon the object', 'Post-test performance: Knowledge retention after completion']
        },
        {
          id: '5-8',
          title: 'Qualitative Evaluation Methods',
          content: 'Subjective feedback and observations for improvement.',
          type: 'content',
          bullets: ['Learner surveys: Satisfaction, clarity, engagement questions', 'Think-aloud protocols: Observe learner while using object', 'Focus groups: Discussions about usability and effectiveness', 'Expert review: Subject matter expert and instructional design review', 'Observation: Watch learners interact with the object', 'Interviews: In-depth feedback from sample learners']
        },
        {
          id: '5-9',
          title: 'Case Study: Learning Object Iteration',
          content: 'Real example showing evaluation and improvement cycle.',
          type: 'content',
          bullets: ['Initial: Biology learning object on photosynthesis created', 'Evaluation 1: 40% completion rate, feedback: "Too text-heavy"', 'Revision 1: Added animations, reduced text by 40%', 'Evaluation 2: 72% completion, but 50% quiz pass rate (problem)', 'Revision 2: Added practice activities, clearer examples', 'Final: 89% completion, 84% pass rate, high satisfaction scores', 'Lesson: Iterative design based on data drives quality improvement']
        }
      ],
      mindMap: {
        id: 'mm-5',
        label: 'LO Evaluation',
        children: [
          {
            id: 'mm-5-1',
            label: 'Content Quality',
            children: [
              { id: 'mm-5-1-1', label: 'Accuracy', children: [] },
              { id: 'mm-5-1-2', label: 'Completeness', children: [] },
              { id: 'mm-5-1-3', label: 'Clarity', children: [] },
              { id: 'mm-5-1-4', label: 'Relevance', children: [] }
            ]
          },
          {
            id: 'mm-5-2',
            label: 'Pedagogical',
            children: [
              { id: 'mm-5-2-1', label: 'Objectives', children: [] },
              { id: 'mm-5-2-2', label: 'Activities', children: [] },
              { id: 'mm-5-2-3', label: 'Assessment', children: [] },
              { id: 'mm-5-2-4', label: 'Feedback', children: [] }
            ]
          },
          {
            id: 'mm-5-3',
            label: 'Technical',
            children: [
              { id: 'mm-5-3-1', label: 'Functionality', children: [] },
              { id: 'mm-5-3-2', label: 'Performance', children: [] },
              { id: 'mm-5-3-3', label: 'Compatibility', children: [] },
              { id: 'mm-5-3-4', label: 'Accessibility', children: [] }
            ]
          },
          {
            id: 'mm-5-4',
            label: 'Usability',
            children: [
              { id: 'mm-5-4-1', label: 'Navigation', children: [] },
              { id: 'mm-5-4-2', label: 'Instructions', children: [] },
              { id: 'mm-5-4-3', label: 'Support', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-5-1',
        type: 'matching',
        title: 'Match Evaluation Criteria',
        description: 'Match evaluation aspects with their descriptions',
        items: [
          {
            id: '1',
            question: 'Accuracy',
            correct: 'Information is correct and fact-based',
            options: ['Information is correct and fact-based', 'Fast loading speed', 'Works on all devices']
          },
          {
            id: '2',
            question: 'Compatibility',
            correct: 'Works on all devices and platforms',
            options: ['Information is correct and fact-based', 'Fast loading speed', 'Works on all devices']
          },
          {
            id: '3',
            question: 'Performance',
            correct: 'Fast loading and response times',
            options: ['Information is correct and fact-based', 'Fast loading speed', 'Works on all devices']
          }
        ]
      },
      practicalActivity: {
        id: 'prac-5-1',
        title: 'Create and Evaluate a Learning Object',
        steps: [
          {
            id: 'step-1',
            title: 'Content Evaluation',
            description: 'Evaluate content quality using the checklist',
            instructions: ['Check accuracy of all facts', 'Verify completeness of content', 'Assess clarity of explanations', 'Confirm alignment with objectives', 'Verify information is current']
          },
          {
            id: 'step-2',
            title: 'Pedagogical Evaluation',
            description: 'Assess learning effectiveness',
            instructions: ['Verify learning objectives are clear', 'Check quality of activities', 'Review assessment questions', 'Verify feedback is helpful', 'Assess difficulty level']
          },
          {
            id: 'step-3',
            title: 'Technical Evaluation',
            description: 'Test technical functionality',
            instructions: ['Test all links and navigation', 'Check multimedia quality', 'Verify accessibility features', 'Test on multiple browsers', 'Check mobile compatibility']
          },
          {
            id: 'step-4',
            title: 'Peer Review & Revision',
            description: 'Get feedback and improve',
            instructions: ['Share with 2-3 peers', 'Collect feedback', 'Document suggestions', 'Make prioritized improvements', 'Re-test after changes']
          }
        ]
      },
      summary: 'Learning objects should be evaluated across four dimensions: (1) Content Quality - accuracy, completeness, clarity, relevance; (2) Pedagogical effectiveness - clear objectives, effective activities, quality assessment; (3) Technical quality - functionality, performance, compatibility, accessibility; (4) Usability - intuitive navigation, clear instructions, support for all learners. Systematic evaluation and peer feedback enable continuous improvement and creation of high-quality learning objects.'
    },
    quiz: {
      id: 'quiz-5',
      title: 'Topic 5 Quiz: Evaluation & Improvement',
      description: 'Test your knowledge of learning object evaluation',
      questions: [
        {
          id: 'q1',
          question: 'What are the four main dimensions of learning object evaluation?',
          options: ['Size, color, speed, price', 'Content Quality, Pedagogical, Technical, Usability', 'Only content matters', 'Only design matters'],
          correctAnswer: 1,
          feedback: 'Correct! Learning objects should be evaluated across content quality, pedagogical effectiveness, technical quality, and usability.'
        },
        {
          id: 'q2',
          question: 'What does accuracy mean in content evaluation?',
          options: ['Visually attractive', 'Information is correct and fact-based', 'Loads quickly', 'Has good colors'],
          correctAnswer: 1,
          feedback: 'Correct! Accuracy means all information is correct and based on reliable sources.'
        },
        {
          id: 'q3',
          question: 'Which is part of pedagogical evaluation?',
          options: ['Design colors', 'Load time', 'Clear learning objectives and effective assessment', 'File size'],
          correctAnswer: 2,
          feedback: 'Correct! Pedagogical evaluation assesses the instructional design, including objectives, activities, assessment, and feedback.'
        },
        {
          id: 'q4',
          question: 'What should technical evaluation include?',
          options: ['Only the graphics', 'Functionality, performance, compatibility, accessibility', 'Only the videos', 'Only the text'],
          correctAnswer: 1,
          feedback: 'Correct! Technical evaluation checks functionality, performance, platform compatibility, and accessibility features.'
        },
        {
          id: 'q5',
          question: 'What is WCAG in relation to learning objects?',
          options: ['A type of content', 'Web Content Accessibility Guidelines', 'A file format', 'A programming language'],
          correctAnswer: 1,
          feedback: 'Correct! WCAG refers to Web Content Accessibility Guidelines that ensure content is accessible to all users.'
        },
        {
          id: 'q6',
          question: 'Why is completeness important in content evaluation?',
          options: ['It makes files larger', 'Ensures all topics are covered', 'Improves loading speed', 'Increases cost'],
          correctAnswer: 1,
          feedback: 'Correct! Completeness ensures all necessary topics are covered to meet learning objectives.'
        },
        {
          id: 'q7',
          question: 'What should you do after identifying evaluation issues?',
          options: ['Ignore them', 'Publish immediately', 'Prioritize and make improvements', 'Delete the object'],
          correctAnswer: 2,
          feedback: 'Correct! After evaluation, you should prioritize issues and make systematic improvements.'
        },
        {
          id: 'q8',
          question: 'How should feedback be provided in a learning object?',
          options: ['Only at the end', 'Never', 'Immediately after activities or assessment', 'Optional'],
          correctAnswer: 2,
          feedback: 'Correct! Immediate feedback helps learners understand their performance and learn effectively.'
        },
        {
          id: 'q9',
          question: 'What is mobile-friendliness important for?',
          options: ['It is not important', 'Learners use various devices', 'Only for fun', 'Reduces quality'],
          correctAnswer: 1,
          feedback: 'Correct! Mobile-friendliness is essential since learners access content on various devices.'
        },
        {
          id: 'q10',
          question: 'When should peer review happen?',
          options: ['Before development', 'After evaluation to get feedback for improvement', 'Never', 'Only if paid'],
          correctAnswer: 1,
          feedback: 'Correct! Peer review after evaluation provides valuable feedback for refinement and improvement.'
        }
      ]
    }
  },

  // Topic 6: Internet and E-Learning
  {
    id: 6,
    number: 6,
    title: 'Internet & E-Learning: Networking Fundamentals',
    description: 'Understand the internet infrastructure supporting e-learning systems',
    color: 'bg-indigo-500',
    icon: '🌐',
    objectives: [
      'Understand computer networking basics',
      'Learn about domain names and DNS',
      'Explore the role of Internet Service Providers',
      'Understand how internet enables e-learning'
    ],
    content: {
      poster: {
        title: 'Internet Infrastructure for E-Learning',
        template: 'diagram',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'INTERNET → Computer Networks → ISP → Domain Names → Web Servers → E-Learning Platforms → Students',
            x: 30,
            y: 50,
            width: 450,
            height: 80,
            fontSize: 13,
            color: '#1f2937'
          }
        ]
      },
      presentation: [
        {
          id: '6-1',
          title: 'Computer Networks Fundamentals',
          content: 'Networks connect computers to share resources and communicate.',
          type: 'title',
          bullets: ['LAN (Local Area Network)', 'WAN (Wide Area Network)', 'Internet (Global Network)', 'Client-Server Architecture']
        },
        {
          id: '6-2',
          title: 'Types of Networks',
          content: 'Different networks serve different purposes and scopes.',
          type: 'content',
          bullets: ['LAN: Limited to small area (home, office)', 'MAN: City or campus level', 'WAN: Spans multiple locations globally', 'Internet: Worldwide interconnection']
        },
        {
          id: '6-3',
          title: 'Client-Server Model',
          content: 'How computers communicate and share resources.',
          type: 'content',
          bullets: ['Server: Provides resources and services', 'Client: Requests services', 'Request-Response cycle', 'Network infrastructure connects them']
        },
        {
          id: '6-4',
          title: 'Domain Names',
          content: 'Human-readable addresses for web resources.',
          type: 'content',
          bullets: ['Example: www.example.com', 'DNS translates to IP address', 'Structure: www.domain.extension', 'TLD: .com, .org, .edu, .net']
        },
        {
          id: '6-5',
          title: 'Internet Service Providers (ISP)',
          content: 'Organizations that provide internet access to users.',
          type: 'content',
          bullets: ['Provide connectivity to internet', 'Offer services (email, hosting, etc.)', 'Maintain infrastructure', 'Enable e-learning access']
        },
        {
          id: '6-6',
          title: 'Internet in E-Learning',
          content: 'How internet enables educational technology.',
          type: 'content',
          bullets: ['Online classes and video conferencing', 'Learning management systems', 'Digital libraries and resources', 'Online assessments', 'Cloud-based collaboration tools']
        },
        {
          id: '6-7',
          title: 'DNS (Domain Name System) Deep Dive',
          content: 'Understanding how domain names work behind the scenes.',
          type: 'content',
          bullets: ['User enters URL in browser (example.com)', 'Browser queries DNS server', 'DNS server looks up IP address (e.g., 93.184.216.34)', 'Browser connects to server using IP address', 'Result: Website content displayed to user', 'Benefits: Easy to remember names, flexible server management']
        },
        {
          id: '6-8',
          title: 'Network Protocols & Standards',
          content: 'Technical standards that enable internet communication.',
          type: 'content',
          bullets: ['HTTP/HTTPS: Web browsing protocol (S = Secure)', 'TCP/IP: Core internet protocols', 'FTP: File transfer protocol', 'SMTP/POP3: Email protocols', 'Video: RTMP, HLS for streaming', 'Standards ensure interoperability across networks']
        },
        {
          id: '6-9',
          title: 'Case Study: University E-Learning Infrastructure',
          content: 'Real-world example of internet infrastructure for education.',
          type: 'content',
          bullets: ['University setup: 50,000+ students, 2000+ faculty, 100+ locations', 'Infrastructure: Campus LAN (1 Gbps), ISP connection (10 Gbps), cloud servers', 'Challenges: Peak usage during class times, international student connectivity', 'Solution: Distributed servers, CDN for content delivery, ISP redundancy', 'Result: 99.9% uptime, <200ms response time, supports 10,000 concurrent users', 'Cost: Annual infrastructure investment $500K+']
        }
      ],
      mindMap: {
        id: 'mm-6',
        label: 'Internet & E-Learning',
        children: [
          {
            id: 'mm-6-1',
            label: 'Computer Networks',
            children: [
              { id: 'mm-6-1-1', label: 'LAN', children: [] },
              { id: 'mm-6-1-2', label: 'WAN', children: [] },
              { id: 'mm-6-1-3', label: 'Internet', children: [] },
              { id: 'mm-6-1-4', label: 'Client-Server', children: [] }
            ]
          },
          {
            id: 'mm-6-2',
            label: 'Domain Names',
            children: [
              { id: 'mm-6-2-1', label: 'DNS System', children: [] },
              { id: 'mm-6-2-2', label: 'IP Address', children: [] },
              { id: 'mm-6-2-3', label: 'Extensions', children: [] }
            ]
          },
          {
            id: 'mm-6-3',
            label: 'ISP',
            children: [
              { id: 'mm-6-3-1', label: 'Connectivity', children: [] },
              { id: 'mm-6-3-2', label: 'Infrastructure', children: [] },
              { id: 'mm-6-3-3', label: 'Services', children: [] }
            ]
          },
          {
            id: 'mm-6-4',
            label: 'E-Learning Applications',
            children: [
              { id: 'mm-6-4-1', label: 'Online Classes', children: [] },
              { id: 'mm-6-4-2', label: 'LMS', children: [] },
              { id: 'mm-6-4-3', label: 'Digital Libraries', children: [] },
              { id: 'mm-6-4-4', label: 'Assessments', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-6-1',
        type: 'matching',
        title: 'Match Network Concepts',
        description: 'Match networking terms with their definitions',
        items: [
          {
            id: '1',
            question: 'LAN',
            correct: 'Local Area Network (small area)',
            options: ['Local Area Network (small area)', 'Large Area Network', 'Learning Area Network']
          },
          {
            id: '2',
            question: 'DNS',
            correct: 'Domain Name System',
            options: ['Digital Network Service', 'Domain Name System', 'Data Network Server']
          },
          {
            id: '3',
            question: 'ISP',
            correct: 'Internet Service Provider',
            options: ['Internet Security Protocol', 'Internet Service Provider', 'Internet System Process']
          }
        ]
      },
      practicalActivity: {
        id: 'prac-6-1',
        title: 'Explore Internet Infrastructure',
        steps: [
          {
            id: 'step-1',
            title: 'Network Analysis',
            description: 'Analyze your network setup',
            instructions: ['Identify your network type', 'Find your ISP', 'Check your IP address', 'Understand your connection type']
          },
          {
            id: 'step-2',
            title: 'Domain Name Research',
            description: 'Explore domain names and DNS',
            instructions: ['Research a domain name', 'Understand domain structure', 'Check whois information', 'Learn about DNS resolution']
          },
          {
            id: 'step-3',
            title: 'E-Learning Platform Exploration',
            description: 'Understand how internet serves e-learning',
            instructions: ['Visit an LMS', 'Check internet requirements', 'Explore online resources', 'Test video streaming capability']
          }
        ]
      },
      summary: 'The internet enables e-learning through computer networks (LAN, WAN, Internet) that use client-server architecture. Domain names provide human-readable addresses, translated by DNS to IP addresses. ISPs provide internet connectivity and infrastructure. The internet supports various e-learning applications: online classes, LMS platforms, digital libraries, online assessments, and cloud-based collaboration tools. Understanding this infrastructure is essential for effectively implementing and using e-learning systems.'
    },
    quiz: {
      id: 'quiz-6',
      title: 'Topic 6 Quiz: Internet & E-Learning',
      description: 'Test your knowledge of internet infrastructure',
      questions: [
        {
          id: 'q1',
          question: 'What does LAN stand for?',
          options: ['Large Area Network', 'Local Area Network', 'Learning Area Network', 'Linear Access Network'],
          correctAnswer: 1,
          feedback: 'Correct! LAN stands for Local Area Network, covering a limited geographic area.'
        },
        {
          id: 'q2',
          question: 'What is the scope of a WAN?',
          options: ['Single building', 'Multiple cities and countries', 'Only local office', 'Only one computer'],
          correctAnswer: 1,
          feedback: 'Correct! WAN (Wide Area Network) spans multiple locations and can be global.'
        },
        {
          id: 'q3',
          question: 'What does DNS stand for?',
          options: ['Data Name Server', 'Domain Name System', 'Digital Network Service', 'Domain Network Server'],
          correctAnswer: 1,
          feedback: 'Correct! DNS stands for Domain Name System, which translates domain names to IP addresses.'
        },
        {
          id: 'q4',
          question: 'What is the structure of a typical domain name?',
          options: ['Random numbers', 'www.domain.extension', 'IP address only', 'Email format'],
          correctAnswer: 1,
          feedback: 'Correct! Domain names follow the structure www.domain.extension (e.g., www.example.com).'
        },
        {
          id: 'q5',
          question: 'What role does an ISP play in e-learning?',
          options: ['Creates content', 'Provides internet connectivity to users', 'Teaches courses', 'Writes textbooks'],
          correctAnswer: 1,
          feedback: 'Correct! ISPs provide the internet connectivity infrastructure that enables users to access e-learning platforms.'
        },
        {
          id: 'q6',
          question: 'What is the client-server model?',
          options: ['One computer only', 'Computers (clients) request services from another computer (server)', 'No communication', 'Only for emails'],
          correctAnswer: 1,
          feedback: 'Correct! The client-server model has clients requesting resources and services from servers.'
        },
        {
          id: 'q7',
          question: 'Which is an application of internet in e-learning?',
          options: ['Physical textbooks', 'Online classes and virtual classrooms', 'Paper assignments', 'No interaction'],
          correctAnswer: 1,
          feedback: 'Correct! The internet enables online classes, virtual classrooms, and various interactive learning platforms.'
        },
        {
          id: 'q8',
          question: 'What does LMS stand for in e-learning?',
          options: ['Large Media System', 'Learning Management System', 'Learning Material Source', 'Learning Mode Setting'],
          correctAnswer: 1,
          feedback: 'Correct! LMS stands for Learning Management System, which manages online courses and learning activities.'
        },
        {
          id: 'q9',
          question: 'How does DNS help with domain names?',
          options: ['It stores videos', 'It translates domain names to IP addresses', 'It creates websites', 'It deletes files'],
          correctAnswer: 1,
          feedback: 'Correct! DNS translates human-readable domain names (like example.com) to IP addresses.'
        },
        {
          id: 'q10',
          question: 'What are the main benefits of internet-enabled e-learning?',
          options: ['Only visual content', 'Accessibility, interactivity, collaboration, resource availability, flexibility', 'Limited to one student', 'Requires no technology'],
          correctAnswer: 1,
          feedback: 'Correct! Internet-enabled e-learning provides accessibility, interactivity, collaboration tools, vast resources, and flexible learning schedules.'
        }
      ]
    }
  }
];
