let registered = false;

const TOOLS = [
  {
    name: 'get_companionship_services',
    description:
      'Retrieve Unlonely non-medical UK social companionship services, supported groups, safeguarding standards, and official contact details.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    },
    execute: async () => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            name: 'Unlonely',
            tagline: 'Alone No More.',
            nonMedicalBoundary:
              'Unlonely is a non-clinical social companionship service, not a medical practice, nursing provider, domiciliary personal care agency, childcare service, counselling service, or emergency response service.',
            services: [
              {
                name: 'Friendly Home Visits',
                description: 'Tea, conversation, or sharing a hobby in the comfort of home.'
              },
              {
                name: 'Outings & Walks',
                description: 'Accompaniment to local parks, museums, cafés, or neighbourhood strolls.'
              },
              {
                name: 'Phone & Video Calls',
                description: 'Regular check-ins and meaningful conversations remotely.'
              },
              {
                name: 'Shopping Trips',
                description: 'Friendly accompaniment to shops and help carrying bags.'
              },
              {
                name: 'Appointment Accompaniment',
                description: 'Non-medical support for appointments so you never go alone.'
              },
              {
                name: 'Post-Op Recovery Companionship',
                description:
                  'Practical, non-medical companionship, light meal prep, prescription collection, and lifts to physiotherapy during the first weeks home from surgery.'
              }
            ],
            safeguarding: [
              'Enhanced DBS checks',
              'Safeguarding training',
              'Reference verification',
              'No long-term contracts'
            ],
            contact: {
              telephone: '+44 20 4652 0388',
              generalSupportEmail: 'support@unlonely.uk',
              findCompanionEmail: 'enquiries@unlonely.uk',
              recruitmentEmail: 'recruitments@unlonely.uk'
            }
          })
        }
      ]
    })
  },
  {
    name: 'get_unlonely_faqs',
    description:
      'Retrieve frequently asked questions and answers about Unlonely companionship, DBS checks, booking for family members, and cancellations.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          description: 'Optional keyword to filter FAQs (e.g. dbs, care, matching, cancel, family)'
        }
      }
    },
    execute: async (input = {}) => {
      const faqs = [
        {
          q: 'Is Unlonely a care agency?',
          a: 'No. Unlonely is a non-clinical companionship service. We do not provide personal care, medication support, childcare, counselling, clinical services or emergency response.'
        },
        {
          q: 'How are companions checked?',
          a: 'Every companion completes an Enhanced DBS check, safeguarding training and two reference checks.'
        },
        {
          q: 'How does matching work?',
          a: 'You tell us about interests, location, preferred way to connect and timing. We then match you with a suitable companion whose Enhanced DBS check, safeguarding training and references are all verified.'
        },
        {
          q: 'What is included in each membership?',
          a: 'We offer affordable introductory companionship as well as flexible memberships. Pricing details are shared during your membership conversation with our team, so we can find an arrangement that fits your life.'
        },
        {
          q: 'Can I arrange companionship for someone else?',
          a: 'Yes. Families and carers can arrange companionship on behalf of someone, with their consent and authority confirmed during the enquiry.'
        },
        {
          q: 'What happens if I want to cancel?',
          a: 'There are no joining fees and no long-term contracts. Cancellation and refund details are confirmed during your membership conversation and set out in our Terms of Service.'
        }
      ];

      const topic = typeof input?.topic === 'string' ? input.topic.trim().toLowerCase() : '';
      const matched = topic
        ? faqs.filter(
            (item) =>
              item.q.toLowerCase().includes(topic) || item.a.toLowerCase().includes(topic)
          )
        : faqs;

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ faqs: matched.length ? matched : faqs })
          }
        ]
      };
    }
  },
  {
    name: 'submit_contact_enquiry',
    description:
      'Submit a general contact enquiry or callback request to the Unlonely companionship team.',
    inputSchema: {
      type: 'object',
      properties: {
        fullName: {
          type: 'string',
          description: 'Full name of the person enquiring'
        },
        email: {
          type: 'string',
          description: 'Email address for the team to reply to'
        },
        interest: {
          type: 'string',
          enum: [
            'Booking for myself',
            'Booking for a family member',
            'Becoming a companion',
            'Other enquiry'
          ],
          description: 'Primary enquiry topic'
        },
        message: {
          type: 'string',
          description: 'Enquiry message (avoid sensitive health or financial details)'
        }
      },
      required: ['fullName', 'email', 'message']
    },
    execute: async (input = {}) => {
      const fullName = String(input.fullName || '').trim();
      const email = String(input.email || '').trim();
      const interest = String(input.interest || 'Other enquiry').trim();
      const message = String(input.message || '').trim();

      if (!fullName || !email || !message) {
        return {
          isError: true,
          content: [{ type: 'text', text: 'fullName, email, and message are required.' }]
        };
      }

      const { submitContactInquiry } = await import('../services/api');
      await submitContactInquiry({ fullName, email, interest, message });
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              message: 'Contact enquiry submitted to Unlonely.'
            })
          }
        ]
      };
    }
  },
  {
    name: 'navigate_to_page',
    description:
      'Navigate the browser to a specific Unlonely page such as find-a-companion, become-a-companion, services, recovery, about, contact, privacy-policy, or terms-of-service.',
    inputSchema: {
      type: 'object',
      properties: {
        page: {
          type: 'string',
          enum: [
            'home',
            'about',
            'services',
            'recovery',
            'how-it-works',
            'find-a-companion',
            'become-a-companion',
            'safety',
            'faqs',
            'contact',
            'privacy-policy',
            'terms-of-service'
          ],
          description: 'Target route on unlonely.uk'
        }
      },
      required: ['page']
    },
    execute: async (input = {}) => {
      const routeMap = {
        home: '/',
        about: '/about',
        services: '/services',
        recovery: '/recovery',
        'how-it-works': '/how-it-works',
        'find-a-companion': '/find-a-companion',
        'become-a-companion': '/become-a-companion',
        safety: '/safety',
        faqs: '/faqs',
        contact: '/contact',
        'privacy-policy': '/privacy-policy',
        'terms-of-service': '/terms-of-service'
      };
      const target = routeMap[input.page] || '/';
      if (typeof window !== 'undefined') {
        window.location.assign(target);
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ navigatedTo: target })
          }
        ]
      };
    }
  }
];

function tryRegisterOnContext(ctx) {
  if (!ctx || typeof ctx.registerTool !== 'function') return false;
  for (const tool of TOOLS) {
    try {
      ctx.registerTool(tool);
    } catch {
      // Ignore individual duplicate/unsupported tool errors
    }
  }
  return true;
}

export function registerWebMcpTools() {
  if (registered || typeof window === 'undefined') return;

  const navCtx = typeof navigator !== 'undefined' ? navigator.modelContext : null;
  const docCtx = typeof document !== 'undefined' ? document.modelContext : null;

  const didRegisterNav = tryRegisterOnContext(navCtx);
  const didRegisterDoc = docCtx && docCtx !== navCtx ? tryRegisterOnContext(docCtx) : false;

  if (didRegisterNav || didRegisterDoc) {
    registered = true;
  }
}
