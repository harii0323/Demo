import { Topic } from '@/types';

// This file extends topics 3-6 with comprehensive content and quiz data
export const EXTENDED_TOPICS: Topic[] = [
  {
    id: 3,
    number: 3,
    title: 'Characteristics & Components of Learning Objects',
    description: 'Deep dive into the structural elements and distinctive features that make effective learning objects',
    color: 'bg-purple-500',
    icon: '🧩',
    objectives: [
      'Identify key characteristics of effective learning objects',
      'Understand granularity and its importance',
      'Explore metadata standards and tagging',
      'Learn about learning object components and structure',
      'Apply ADDIE model to learning object design'
    ],
    content: {
      poster: {
        title: 'Learning Object Components',
        template: 'structural',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: '6 Key Characteristics of Learning Objects:\n1. Reusability\n2. Accessibility\n3. Interoperability\n4. Durability\n5. Granularity\n6. Metadata',
            x: 50,
            y: 30,
            width: 400,
            height: 150,
            fontSize: 16,
            color: '#7c3aed'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Granularity: Appropriate size of learning object\n• Atomic LO: Single concept (5-15 min)\n• Molecular LO: Multiple concepts (15-60 min)\n• Molar LO: Complete unit (1+ hours)',
            x: 50,
            y: 190,
            width: 400,
            height: 120,
            fontSize: 14,
            color: '#9333ea'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'Core Components:\n✓ Content (objectives, materials, examples)\n✓ Assessment (activities, quizzes, feedback)\n✓ Metadata (descriptive information)\n✓ Interactions (user engagement)\n✓ Sequencing (learning path)',
            x: 50,
            y: 320,
            width: 400,
            height: 130,
            fontSize: 14,
            color: '#5b21b6'
          }
        ]
      },
      presentation: [
        {
          id: '3-1',
          title: 'Characteristics of Learning Objects',
          content: 'Effective learning objects share distinctive characteristics that enable their reuse and effectiveness.',
          type: 'content',
          bullets: [
            'Reusability: Can be used in multiple contexts and courses',
            'Accessibility: Usable by all learners with diverse needs',
            'Interoperability: Compatible with different systems and platforms',
            'Durability: Maintains value and functionality over time',
            'Granularity: Appropriately sized for a single learning concept',
            'Metadata: Properly documented for discovery and reuse'
          ]
        },
        {
          id: '3-2',
          title: 'Understanding Granularity',
          content: 'Granularity refers to the appropriate size and scope of a learning object.',
          type: 'content',
          bullets: [
            'Atomic Learning Objects: Focus on single concept (5-15 minutes)',
            'Molecular Learning Objects: Multiple related concepts (15-60 minutes)',
            'Molar Learning Objects: Complete educational unit (1+ hours)',
            'Benefits: Flexibility, reusability, faster updates',
            'Challenges: Finding the right balance',
            'Decision factors: Topic complexity, learning outcomes, learner level'
          ]
        },
        {
          id: '3-3',
          title: 'Metadata and Tagging Standards',
          content: 'Metadata enables discovery, interoperability, and effective use of learning objects.',
          type: 'content',
          bullets: [
            'LOM (Learning Object Metadata): IEEE standard for description',
            'Elements: Title, description, author, subject, difficulty, duration',
            'Classification: Keywords, educational level, resource type',
            'Rights: Usage permissions, licensing, copyright',
            'Benefits: Improved searchability, standards compliance, reuse potential'
          ]
        },
        {
          id: '3-4',
          title: 'Learning Object Architecture',
          content: 'Well-structured learning objects contain integrated components.',
          type: 'content',
          bullets: [
            'Learning Objectives: Clear goals and outcomes',
            'Content Elements: Lessons, examples, multimedia',
            'Assessment Components: Activities, quizzes, feedback',
            'Interaction Design: User engagement mechanisms',
            'Navigation: Clear pathways through content',
            'Support Materials: Help, hints, additional resources'
          ]
        },
        {
          id: '3-5',
          title: 'ADDIE Model for LO Design',
          content: 'Systematic design approach for effective learning objects.',
          type: 'content',
          bullets: [
            'Analysis: Define objectives, assess learners, analyze content',
            'Design: Structure content, plan interactions, specify assessments',
            'Development: Create content, build assessments, develop interactions',
            'Implementation: Deploy in LMS, conduct training, provide support',
            'Evaluation: Gather feedback, assess effectiveness, iterate improvements'
          ]
        },
        {
          id: '3-6',
          title: 'Quality Standards for Learning Objects',
          content: 'Best practices ensure effective and professional learning objects.',
          type: 'content',
          bullets: [
            'Content Quality: Accurate, current, well-organized information',
            'Technical Quality: Proper functioning, fast loading, compatibility',
            'Design Quality: Clear layout, logical flow, visual appeal',
            'Pedagogical Quality: Aligned objectives, appropriate activities, effective feedback',
            'Accessibility Quality: Universal design, multiple formats, assistive tech support',
            'Usability: Intuitive navigation, minimal learning curve, help systems'
          ]
        }
      ],
      mindMap: {
        id: 'mm-3',
        label: 'Learning Object Components',
        children: [
          {
            id: 'mm-3-1',
            label: 'Characteristics',
            children: [
              { id: 'mm-3-1-1', label: 'Reusability', children: [] },
              { id: 'mm-3-1-2', label: 'Accessibility', children: [] },
              { id: 'mm-3-1-3', label: 'Interoperability', children: [] },
              { id: 'mm-3-1-4', label: 'Durability', children: [] },
              { id: 'mm-3-1-5', label: 'Granularity', children: [] }
            ]
          },
          {
            id: 'mm-3-2',
            label: 'Granularity Levels',
            children: [
              { id: 'mm-3-2-1', label: 'Atomic (5-15 min)', children: [] },
              { id: 'mm-3-2-2', label: 'Molecular (15-60 min)', children: [] },
              { id: 'mm-3-2-3', label: 'Molar (1+ hours)', children: [] }
            ]
          },
          {
            id: 'mm-3-3',
            label: 'Core Components',
            children: [
              { id: 'mm-3-3-1', label: 'Content', children: [] },
              { id: 'mm-3-3-2', label: 'Assessment', children: [] },
              { id: 'mm-3-3-3', label: 'Metadata', children: [] },
              { id: 'mm-3-3-4', label: 'Interactions', children: [] }
            ]
          },
          {
            id: 'mm-3-4',
            label: 'ADDIE Process',
            children: [
              { id: 'mm-3-4-1', label: 'Analysis', children: [] },
              { id: 'mm-3-4-2', label: 'Design', children: [] },
              { id: 'mm-3-4-3', label: 'Development', children: [] },
              { id: 'mm-3-4-4', label: 'Implementation', children: [] },
              { id: 'mm-3-4-5', label: 'Evaluation', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-3-1',
        type: 'matching',
        title: 'Match LO Concepts with Definitions',
        description: 'Test your understanding of learning object terminology',
        items: [
          { id: '1', question: 'Granularity', correct: 'Appropriate size and scope of LO', options: ['Appropriate size and scope of LO', 'Number of learners', 'File storage size', 'Screen resolution'] },
          { id: '2', question: 'Metadata', correct: 'Descriptive information about LO', options: ['Metal storage', 'Descriptive information about LO', 'Learning objectives', 'Student feedback'] },
          { id: '3', question: 'Atomic LO', correct: 'Single concept (5-15 min)', options: ['Multiple units', 'Single concept (5-15 min)', 'Very large unit', 'Testing only'] },
          { id: '4', question: 'LOM', correct: 'Learning Object Metadata standard', options: ['Local Operating Model', 'Learning Object Metadata standard', 'Large Object Manager', 'Linear Organization Model'] },
          { id: '5', question: 'SCORM', correct: 'Standardized LO model', options: ['Student Course Online Resource', 'Standardized LO model', 'System Communication Objective', 'Secure Content Object'] }
        ]
      },
      practicalActivity: {
        id: 'prac-3-1',
        title: 'Design a Learning Object',
        steps: [
          {
            id: 'step-1',
            title: 'Select Topic',
            description: 'Choose a topic to develop into a learning object',
            instructions: [
              'Select a topic you know well',
              'Define specific learning objectives (2-3 objectives)',
              'Identify target learner audience',
              'Determine appropriate granularity level',
              'Document your topic selection'
            ]
          },
          {
            id: 'step-2',
            title: 'Create Metadata',
            description: 'Develop comprehensive metadata for your LO',
            instructions: [
              'Write a clear title',
              'Create detailed description',
              'List keywords and subject tags',
              'Specify difficulty level',
              'Estimate duration',
              'Define format and requirements',
              'Note licensing and rights'
            ]
          },
          {
            id: 'step-3',
            title: 'Design Components',
            description: 'Plan all learning object components',
            instructions: [
              'Outline content structure',
              'Design interactive activities',
              'Plan assessment items',
              'Create feedback strategy',
              'Plan user interactions',
              'Design visual layout'
            ]
          }
        ]
      },
      summary: 'Learning objects possess six key characteristics: reusability, accessibility, interoperability, durability, granularity, and metadata. Granularity determines appropriate scope and size. Metadata standards like LOM enable discovery and reuse. Core components include content, assessment, metadata, interactions, and sequencing. The ADDIE model provides systematic design approach. Quality standards ensure effective, professional learning objects.'
    },
    quiz: {
      id: 'quiz-3',
      title: 'Topic 3 Quiz: Learning Object Characteristics',
      description: 'Test your understanding of LO components and characteristics',
      questions: [
        {
          id: 'q1',
          question: 'What is granularity?',
          options: [
            'The texture of content',
            'Appropriate size and scope of a learning object',
            'Number of students',
            'Cost of development'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Granularity refers to the appropriate scope of a LO.',
          explanation: 'Granularity affects reusability and effectiveness of learning objects.'
        },
        {
          id: 'q2',
          question: 'What is the time duration for an atomic learning object?',
          options: ['1-5 minutes', '5-15 minutes', '30-60 minutes', '1-2 hours'],
          correctAnswer: 1,
          feedback: 'Correct! Atomic LOs typically take 5-15 minutes.',
          explanation: 'Atomic LOs focus on single concepts and are brief and focused.'
        },
        {
          id: 'q3',
          question: 'What does metadata include?',
          options: [
            'Only images',
            'Only videos',
            'Descriptive information like title, author, subject, difficulty',
            'Student names'
          ],
          correctAnswer: 2,
          feedback: 'Correct! Metadata provides comprehensive description.',
          explanation: 'Metadata is essential for discovering and reusing learning objects.'
        },
        {
          id: 'q4',
          question: 'Which standard defines learning object metadata?',
          options: ['SCORM', 'HTML', 'LOM (Learning Object Metadata)', 'XML'],
          correctAnswer: 2,
          feedback: 'Correct! LOM is the IEEE standard for metadata.',
          explanation: 'LOM specifies consistent metadata elements across systems.'
        },
        {
          id: 'q5',
          question: 'What is a molecular learning object?',
          options: [
            'Made of molecules',
            'Multiple related concepts (15-60 minutes)',
            'Very small unit',
            'Chemical learning'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Molecular LOs cover related concepts.',
          explanation: 'Molecular LOs are medium-sized units combining several concepts.'
        },
        {
          id: 'q6',
          question: 'Why is accessibility important in learning objects?',
          options: [
            'It makes them cheaper',
            'It allows all learners to use them, including those with disabilities',
            'It speeds up learning',
            'It reduces file size'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Accessibility ensures universal usability.',
          explanation: 'Accessible LOs accommodate diverse learner needs and abilities.'
        },
        {
          id: 'q7',
          question: 'What is the ADDIE model used for?',
          options: [
            'Adding files',
            'Systematic instructional design process',
            'Advanced display interface',
            'Administrative duties'
          ],
          correctAnswer: 1,
          feedback: 'Correct! ADDIE is a design framework.',
          explanation: 'ADDIE (Analyze, Design, Develop, Implement, Evaluate) guides LO development.'
        },
        {
          id: 'q8',
          question: 'Which is NOT a component of a learning object?',
          options: ['Objectives', 'Assessment', 'Metadata', 'Physical materials'],
          correctAnswer: 3,
          feedback: 'Correct! Learning objects are digital.',
          explanation: 'Learning objects do not include physical materials.'
        },
        {
          id: 'q9',
          question: 'What makes a learning object durable?',
          options: [
            'Made of strong materials',
            'Remains relevant and functional over time',
            'Very popular',
            'Frequently updated'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Durability ensures longevity.',
          explanation: 'Durable LOs maintain value and applicability over years.'
        },
        {
          id: 'q10',
          question: 'What is interoperability?',
          options: [
            'Operating a business',
            'Working across different platforms and systems',
            'Internet operation',
            'Cooperative learning'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Interoperability enables cross-platform use.',
          explanation: 'Interoperable LOs work with various LMS and systems.'
        }
      ]
    }
  },

  {
    id: 4,
    number: 4,
    title: 'Hands-on Learning Object Development',
    description: 'Practical skills for creating effective learning objects using tools and methodologies',
    color: 'bg-red-500',
    icon: '🛠️',
    objectives: [
      'Master learning object authoring tools',
      'Apply instructional design principles',
      'Create multimedia-enhanced learning objects',
      'Implement assessment within learning objects',
      'Validate and test learning objects'
    ],
    content: {
      poster: {
        title: 'LO Development Tools & Workflow',
        template: 'workflow',
        sections: [
          {
            id: 'section-1',
            type: 'text',
            content: 'Authoring Tools:\n• Articulate Storyline\n• Adobe Captivate\n• Camtasia\n• Open Source: Xerte, Oppia',
            x: 50,
            y: 30,
            width: 400,
            height: 100,
            fontSize: 15,
            color: '#dc2626'
          },
          {
            id: 'section-2',
            type: 'text',
            content: 'Development Workflow:\n1. Plan Content\n2. Create Storyboard\n3. Develop Media\n4. Build Interactions\n5. Add Assessment\n6. Test & Review',
            x: 50,
            y: 140,
            width: 400,
            height: 120,
            fontSize: 14,
            color: '#b91c1c'
          },
          {
            id: 'section-3',
            type: 'text',
            content: 'Key Elements:\n✓ Clear learning path\n✓ Interactive activities\n✓ Multimedia content\n✓ Formative feedback\n✓ Summative assessment',
            x: 50,
            y: 270,
            width: 400,
            height: 120,
            fontSize: 14,
            color: '#991b1b'
          }
        ]
      },
      presentation: [
        {
          id: '4-1',
          title: 'Instructional Design Principles for LO',
          content: 'Effective learning objects follow proven instructional design principles.',
          type: 'content',
          bullets: [
            'Clear Learning Objectives: Specific, measurable, achievable outcomes',
            'Active Learning: Engage learners through interaction and participation',
            'Multimedia Principle: Use text, images, audio, video strategically',
            'Feedback: Immediate, specific, constructive responses to learner actions',
            'Scaffolding: Support that gradually reduces as competence increases',
            'Assessment: Aligned with objectives, multiple formats, formative and summative'
          ]
        },
        {
          id: '4-2',
          title: 'Selecting Authoring Tools',
          content: 'Various tools support learning object development with different capabilities.',
          type: 'content',
          bullets: [
            'Articulate Storyline: Professional, interactive, responsive design',
            'Adobe Captivate: Screen recording, simulation, responsive output',
            'Camtasia: Video capture, editing, interactive video creation',
            'Xerte (Open Source): Web-based, SCORM compliant, no cost',
            'Oppia (Open Source): Exploratory learning, collaborative development',
            'Considerations: Budget, features, ease of use, output formats'
          ]
        },
        {
          id: '4-3',
          title: 'Creating Effective Storyboards',
          content: 'Storyboarding provides the blueprint for learning object development.',
          type: 'content',
          bullets: [
            'Define slides/screens and sequence',
            'Specify content for each screen (text, images, media)',
            'Plan interactions and user actions',
            'Design assessment questions and feedback',
            'Note branching logic and pathways',
            'Include timing and transitions',
            'Detail accessibility requirements'
          ]
        },
        {
          id: '4-4',
          title: 'Multimedia Integration',
          content: 'Strategically incorporating multimedia enhances learning effectiveness.',
          type: 'content',
          bullets: [
            'Images: Support comprehension, break up text, aid memory',
            'Audio: Narration, explanations, language learning',
            'Video: Demonstrations, simulations, real-world examples',
            'Animations: Show processes, clarify concepts, maintain engagement',
            'Interactive Elements: Buttons, sliders, dropdowns increase engagement',
            'Balance: Use multimedia purposefully, avoid overwhelming'
          ]
        },
        {
          id: '4-5',
          title: 'Assessment & Feedback in Learning Objects',
          content: 'Effective assessment drives learning and provides guidance.',
          type: 'content',
          bullets: [
            'Formative Assessment: Frequent checks during learning (quizzes, exercises)',
            'Feedback: Immediate, specific, encouraging, constructive',
            'Multiple Types: Multiple choice, short answer, drag-drop, matching',
            'Adaptive Paths: Branch based on performance for personalized learning',
            'Summative Assessment: Final evaluation of achievement',
            'Analytics: Track learner progress and identify struggles'
          ]
        },
        {
          id: '4-6',
          title: 'Testing & Quality Assurance',
          content: 'Rigorous testing ensures quality and effectiveness.',
          type: 'content',
          bullets: [
            'Functionality Testing: All features work as designed',
            'Browser Testing: Works across different browsers and devices',
            'Accessibility Testing: Screen readers, keyboard navigation, color contrast',
            'Performance Testing: Loading times, media playback, responsiveness',
            'Usability Testing: Clear instructions, intuitive navigation',
            'Learner Testing: Pilot with actual learners, gather feedback'
          ]
        }
      ],
      mindMap: {
        id: 'mm-4',
        label: 'LO Development',
        children: [
          {
            id: 'mm-4-1',
            label: 'Authoring Tools',
            children: [
              { id: 'mm-4-1-1', label: 'Articulate Storyline', children: [] },
              { id: 'mm-4-1-2', label: 'Adobe Captivate', children: [] },
              { id: 'mm-4-1-3', label: 'Camtasia', children: [] },
              { id: 'mm-4-1-4', label: 'Xerte (Open Source)', children: [] }
            ]
          },
          {
            id: 'mm-4-2',
            label: 'Design Process',
            children: [
              { id: 'mm-4-2-1', label: 'Storyboard', children: [] },
              { id: 'mm-4-2-2', label: 'Create Content', children: [] },
              { id: 'mm-4-2-3', label: 'Add Interactions', children: [] },
              { id: 'mm-4-2-4', label: 'Assessment', children: [] },
              { id: 'mm-4-2-5', label: 'Test', children: [] }
            ]
          },
          {
            id: 'mm-4-3',
            label: 'Content Elements',
            children: [
              { id: 'mm-4-3-1', label: 'Text', children: [] },
              { id: 'mm-4-3-2', label: 'Images', children: [] },
              { id: 'mm-4-3-3', label: 'Audio', children: [] },
              { id: 'mm-4-3-4', label: 'Video', children: [] },
              { id: 'mm-4-3-5', label: 'Animations', children: [] }
            ]
          }
        ]
      },
      activity: {
        id: 'act-4-1',
        type: 'dragdrop',
        title: 'Match Tools with Features',
        description: 'Match authoring tools with their primary features',
        items: [
          { id: 'tool-articulate-storyline', question: 'Articulate Storyline', correct: 'Interactive authoring, responsive design', options: [] },
          { id: 'tool-adobe-captivate', question: 'Adobe Captivate', correct: 'Screen recording, simulations', options: [] },
          { id: 'tool-camtasia', question: 'Camtasia', correct: 'Video capture and editing', options: [] },
          { id: 'tool-xerte', question: 'Xerte', correct: 'Open source, SCORM compliant', options: [] },
          { id: 'tool-oppia', question: 'Oppia', correct: 'Exploratory learning, collaborative', options: [] }
        ]
      },
      practicalActivity: {
        id: 'prac-4-1',
        title: 'Create a Learning Object Project Plan',
        steps: [
          {
            id: 'step-1',
            title: 'Design Phase',
            description: 'Plan your learning object project',
            instructions: [
              'Define learning objectives (2-3 specific outcomes)',
              'Create content outline (main topics, subtopics)',
              'Sketch screen layouts for key slides',
              'Plan assessment items',
              'Identify multimedia needs'
            ]
          },
          {
            id: 'step-2',
            title: 'Create Storyboard',
            description: 'Develop detailed storyboard',
            instructions: [
              'Draw/describe each screen/slide',
              'Write content for each screen',
              'Note media requirements',
              'Plan user interactions',
              'Indicate feedback and branching logic'
            ]
          },
          {
            id: 'step-3',
            title: 'Select Tools',
            description: 'Choose development tools',
            instructions: [
              'Research available authoring tools',
              'List requirements for your LO',
              'Compare tool features against needs',
              'Select appropriate tools',
              'Justify your selection'
            ]
          }
        ]
      },
      summary: 'Learning object development requires understanding instructional design principles and selecting appropriate authoring tools. Effective design follows systematic process: planning, storyboarding, content creation, multimedia integration, assessment design, and testing. Multiple tools support different needs from basic to advanced. Quality assurance ensures functionality, accessibility, and effectiveness. Hands-on practice develops proficiency in creating professional learning objects.'
    },
    quiz: {
      id: 'quiz-4',
      title: 'Topic 4 Quiz: LO Development Practice',
      description: 'Test your practical knowledge of learning object creation',
      questions: [
        {
          id: 'q1',
          question: 'What is the first step in developing a learning object?',
          options: ['Select a tool', 'Define learning objectives', 'Create graphics', 'Record audio'],
          correctAnswer: 1,
          feedback: 'Correct! Clear objectives guide all development.',
          explanation: 'Learning objectives determine content, assessment, and instructional strategies.'
        },
        {
          id: 'q2',
          question: 'What is a storyboard?',
          options: [
            'A board for telling stories',
            'Blueprint showing screens/slides and content sequence',
            'A video script',
            'A test document'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Storyboard is the development blueprint.',
          explanation: 'Storyboards plan layout, content, interactions, and media for each screen.'
        },
        {
          id: 'q3',
          question: 'Which is NOT a typical authoring tool for LOs?',
          options: ['Articulate Storyline', 'Adobe Captivate', 'Microsoft PowerPoint', 'Xerte'],
          correctAnswer: 2,
          feedback: 'Correct! PowerPoint is not designed as an LO authoring tool.',
          explanation: 'Dedicated LO authoring tools have specialized features for interactivity and SCORM compliance.'
        },
        {
          id: 'q4',
          question: 'What is formative assessment?',
          options: [
            'Final test at end of course',
            'Frequent checks during learning for feedback and guidance',
            'Written paper assignment',
            'Graded homework'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Formative assessment guides learning.',
          explanation: 'Formative assessment provides feedback to improve learning during instruction.'
        },
        {
          id: 'q5',
          question: 'Why include multimedia in learning objects?',
          options: [
            'Make it longer',
            'Support comprehension, maintain engagement, accommodate learning styles',
            'Fill up space',
            'Meet requirements'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Multimedia enhances learning effectiveness.',
          explanation: 'Strategic multimedia supports multiple learning modalities and improves retention.'
        },
        {
          id: 'q6',
          question: 'What should feedback in LOs include?',
          options: [
            'Only whether answer is right or wrong',
            'Specific, immediate, constructive guidance',
            'Just correct answer',
            'Student name'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Effective feedback is specific and constructive.',
          explanation: 'Good feedback explains why answer is correct/incorrect and guides improvement.'
        },
        {
          id: 'q7',
          question: 'What is accessibility testing?',
          options: [
            'Testing if anyone can find it',
            'Testing usability by various groups',
            'Testing keyboard navigation, screen readers, color contrast',
            'Testing internet speed'
          ],
          correctAnswer: 2,
          feedback: 'Correct! Accessibility testing ensures universal usability.',
          explanation: 'Accessibility testing verifies usability by people with disabilities.'
        },
        {
          id: 'q8',
          question: 'What does responsive design mean?',
          options: [
            'Responds quickly',
            'Adapts to different screen sizes and devices',
            'Gives feedback',
            'Works on desktop only'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Responsive design adapts to various devices.',
          explanation: 'Responsive LOs work effectively on desktops, tablets, and smartphones.'
        },
        {
          id: 'q9',
          question: 'What is the purpose of pilot testing?',
          options: [
            'Practice testing',
            'Test with actual learners to identify issues',
            'Testing only instructors',
            'Final certification'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Pilot testing validates with real learners.',
          explanation: 'Pilot testing reveals usability and effectiveness issues before full deployment.'
        },
        {
          id: 'q10',
          question: 'What makes a multimedia element effective?',
          options: [
            'Large file size',
            'Serves a pedagogical purpose and enhances learning',
            'Lots of animations',
            'Only for decoration'
          ],
          correctAnswer: 1,
          feedback: 'Correct! Effective multimedia serves learning goals.',
          explanation: 'Purposeful multimedia directly supports instructional objectives.'
        }
      ]
    }
  }
];

export default EXTENDED_TOPICS;
