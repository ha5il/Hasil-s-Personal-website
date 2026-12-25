import { shuffle } from "../utils.js";

const projects = [
    {
        name: "KTM Retail",
        tagLine: "Vue.js-based e-commerce website.",
        coverImage: "/project/ktmretail.JPG",
        type: "it",
        urlSlug: "ktmretail-jockey-nepal-vuejs-ecommerce-website",
        id: 1,
        technologies: ['Vuejs', 'Laravel'],
        contributionLevels: {
            Design: 7,
            Backend: 40,
            Frontend: 53,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'KTM Retail is created for the authorized dealer of Jockey and Dixey in Nepal. The website and mobile app allow users to purchase items with digital payment and track their status. It also has reliable options for admin to activate offers and flash sales during festivals.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Products with Multiple sizes with individual prices'
            }, {
                badge: 'Feature',
                text: 'Products Filter API (Laravel Eloquent)'
            }, {
                badge: 'Security',
                text: 'Middleware Protection for admin and staff accounts'
            }, {
                badge: 'Feature',
                text: 'Banners management'
            }, {
                badge: 'Marketing',
                text: 'Web Analytics'
            }, {
                badge: 'Marketing',
                text: 'Dynamic banners redirection'
            }, {
                badge: 'Marketing',
                text: 'Promo Codes and Discount Management'
            }, {
                badge: 'Feature',
                text: 'Order Status/Report management'
            }],
        }]
    },
    {
        name: "Intranery",
        tagLine: "E-commerce website for dealers to sell products as done by Daraz.",
        coverImage: "/project/intranery.JPG",
        type: "it",
        urlSlug: "intranery-nepal-vuejs-ecommerce-website",
        id: 2,
        technologies: ['Vuejs', 'Laravel'],
        contributionLevels: {
            Design: 13,
            Backend: 38,
            Frontend: 50,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Intranery Online means buying or purchasing stationery and other products online (The Internet Technology). Today, the development of technology is increasing rapidly in the world. The internet has turned our existence upside down. It has revolutionized communication, to the extent that is now our preferred medium of everyday communication. In almost everything we do today, we use the Internet. Ordering a pizza, buying a television, sharing a moment with a friend and many more.'
                }, {
                    text: 'Intranery Online is also the same. The buyer\'s decision-making process has changed dramatically in recent years. Buyers are conducting extensive research online before ever speaking to a salesperson. Buyers are also making more direct purchases online and via their smartphone, never stepping foot into traditional brick-and-mortar locations. Thinking about it Intranery is developed and it aims to provide door-to-door facilities for every people. Now every people can order and get the necessary goods very fast by sitting and ordering from your own house and office through Intranery service. Intranery has access to thousands of products through hundreds of high street and non-high street stores nearly. Intranery provides a broad variety of items from Stationery, electronics and technology, to furnishing and other devices.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'API for Dealers Section'
            }, {
                badge: 'Security',
                text: 'Middleware Protection for admin and staff accounts'
            }, {
                badge: 'Marketing',
                text: 'Web Analytics'
            }],
        }]
    },
    {
        name: "Foreveryng",
        tagLine: "E-commerce website designed for discounts.",
        coverImage: "/project/foreveryng.JPG",
        type: "it",
        urlSlug: "foreveryng-online-beauty-store-nepal",
        id: 3,
        website: '//foreveryng.com',
        technologies: ['Laravel'],
        contributionLevels: {
            Design: 6,
            Backend: 50,
            API: 38,
            Frontend: 6,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'The project is created to replace the WordPress site crafted with WooCommerce. Since WooCommerce is not targeted to the Nepalese market, we had to build a better platform than that.'
                },
                {
                    text: 'Foreveryng not only sells products online but also has a reward point system, gift card, and promo management system to boost marketing. On the other hand, it is also capable of tracking user referrals to provide extra offers and discounts.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Backend',
                text: 'Product Management with multiple sizes, colors, and different prices'
            }, {
                badge: 'Feature',
                text: 'Product Feedback'
            }, {
                badge: 'Feature',
                text: 'API'
            }, {
                badge: 'Security',
                text: 'Middleware Protection for admin and staff accounts'
            }, {
                badge: 'Marketing',
                text: 'Web Analytics'
            }, {
                badge: 'Feature',
                text: 'Discounts and offers management'
            }, {
                badge: 'Security',
                text: 'Gift Card and Promo Code'
            }, {
                badge: 'Optimization',
                text: 'Database Relations and Laravel Eloquent'
            }, {
                badge: 'Security',
                text: 'Shipment tracking and Reward Points as per order item status'
            }],
        }, {
            title: 'Team',
            titleIcon: 'people',
            lists: [{
                badge: 3,
                text: 'UI/UX'
            }, {
                badge: 2,
                text: 'Backend'
            }, {
                badge: 2,
                text: 'Android'
            }, {
                badge: 1,
                text: 'IOS'
            }],
        }]
    },
    {
        name: "Kourtier Courier",
        tagLine: "Web app for courier tracking management.",
        coverImage: "/project/kourtier.JPG",
        type: "it",
        urlSlug: "kourtier-courier-services-cargo-freight",
        id: 4,
        website: '//kourtiercourier.com.np',
        technologies: ['Laravel', 'jQuery'],
        contributionLevels: {
            Design: 20,
            Backend: 80,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Kourtier Couriers Pvt. Ltd. was established in 1997 by Mr. Pawan Kishore Rathi with a group of professionals who have over a decade of experience in their respective fields. Today, Kourtier is the leading and the largest network courier service provider in Nepal covering a self-network of more than 130 service stations around Nepal with a strong and well-set-up delivery structure in Kathmandu valley. The Company is running with advanced and scientific management using world-class technology and having quality manpower. Kourtier has come up with a fresh team and technology to address your customized requirements and by more than a decade and a half long experience, we are aware of the type and sensitivity of consignment; the process of delivery; standard POD requirements and delivery schedule structure. Kourtier has the required infrastructure, manpower, expertise, and technology to do such activities smoothly.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Optimization',
                text: 'Shifted Admin Report section to Laravel Eloquent'
            }],
        }]
    },
    {
        name: "Mero Pharmacist",
        tagLine: "Pharmacy inquiries online.",
        coverImage: "/project/meropharmacist.JPG",
        type: "it",
        urlSlug: "mero-pharmacist-pharma-srs-online-enquire",
        id: 5,
        website: '//meropharmacist.com',
        technologies: ['Laravel'],
        contributionLevels: {
            Backend: 100,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Meropharmacist is the first of its kind to provide counseling to the patients on the medicines they are taking. Lack of awareness regarding medicine use is a serious problem in Nepal, with almost every Nepali lacking the right information about \'what and how\' on their medicines. Time and again, this has resulted in serious medicine-related concerns like drug overuse, misuse, adverse drug reactions, and lack of patient compliance.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Frontend',
                text: 'Social login'
            }, {
                badge: 'Feature',
                text: 'Patient counseling questions module (simple CRUD for submitting and answering medicine questions).'
            }, {
                badge: 'Marketing',
                text: 'Blog share feature'
            }],
        }]
    }, {
        name: "CMS Site",
        tagLine: "October Content Management System",
        coverImage: "/project/cms.JPG",
        type: "it",
        urlSlug: "cms-website-nepal",
        id: 6,
        technologies: ['October CMS'],
        contributionLevels: {
            Backend: 100,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'October CMS based website built for a local news agency to publish news, articles and blogs, with media uploads managed by the agency itself.'
                },
                {
                    text: 'The site also exposed a set of APIs that powered a basic companion mobile app for reading the news and blog posts (the app itself was built by another team). The custom plugins were written to be reusable across our other October CMS projects.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Backend',
                text: 'Blog Post Management'
            }, {
                badge: 'Feature',
                text: 'APIs for the companion news-reader mobile app.'
            }, {
                badge: 'Feature',
                text: 'Reusable custom October CMS plugins shared across other projects.'
            }, {
                badge: 'Marketing',
                text: 'Highlight blog post'
            }],
        }]
    }, {
        name: "Fixolla",
        tagLine: "Online mobile and laptop repair in Bangalore.",
        coverImage: "/project/fixolla.JPG",
        type: "it",
        urlSlug: "fixolla-india-simplifying-lives-repair-mobile-tablet-laptop-online",
        id: 7,
        technologies: ['Java', 'Laravel', 'Android Studio'],
        contributionLevels: {
            AndroidApp: 50,
            Design: 13,
            Backend: 25,
            Frontend: 13,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Fixolla takes gadget repairing to the next level. Their innovative backend system and unparalleled customer care for smartphones and laptops ensure 100% customer satisfaction. From a broken screen to a frozen OS, they fix it all.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Android app with courier-style repair tracking: dropped at repair center, technician assigned, repaired, out for delivery.'
            }, {
                badge: 'Feature',
                text: 'API'
            }, {
                badge: 'Security',
                text: 'Protection of User Data'
            }, {
                badge: 'Marketing',
                text: 'Competitor-monitoring script (Google Alerts style) that tracked rival products\' website activities and new features.'
            }],
        }]
    },
    {
        name: "RFID Limiter",
        tagLine: "An Arduino UNO based project for limiting the RFID Scans.",
        type: "ee",
        urlSlug: "rfid-limiter-arduino-uno-limiting-scans",
        id: 8,
        technologies: ['Arduino'],
        contributionLevels: {
            'C/C++': 30,
            Hardware: 70,
        },
        sourceCode: "//github.com/ha5il/RFID-Limiter",
        details: [{
            title: 'Project Overview',
            titleIcon: 'receipt',
            paragraphs: [
                {
                    text: 'Usually RFID cards are used for authorizing by knowing the identity of the carrier. I built the device with an option to limit the number of authorizations to the individual cardholder. After (n) number of scans, the device revokes the access unless re-authorized by system head.'
                },
                {
                    text: 'It was a proof-of-concept I developed at my first employer, a laundry machine sales and service company. Laundry customers get an RFID card that tracks their wash history. For example, hostel residents get 3 free washes per month, and the device enforces that limit.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Count card scans'
            }, {
                badge: 'Feature',
                text: 'Warn on last scan'
            }, {
                badge: 'Security',
                text: 'Visual notification on false card or revoked card'
            }, {
                badge: 'Security',
                text: 'Log scan history with timestamp to SD card'
            }],
        }]
    },
    {
        name: "RABC Analyser",
        tagLine: "Windows console based app for extracting the total washes done in Danube Washer. Also C# based GUI app is partially developed!",
        type: "ee",
        urlSlug: "rabc-analyser-windows-console-app-danube-international-washer-extractor",
        id: 9,
        technologies: ['Visual Studio'],
        contributionLevels: {
            'C++': 80,
            'C#': 20,
        },
        sourceCode: "//github.com/ha5il/RABC-Analyser",
        details: [{
            title: 'Project Overview',
            titleIcon: 'receipt',
            paragraphs: [
                {
                    text: 'Danube International Washer-Extractor keeps the record of washes done in the machine with the timestamp. The app is made to calculate total kgs of washes done by machine to report the laundry owner so that he can cross-check it with revenue collected.'
                },
                {
                    text: 'The washer exposes its debugging log files and wash records over a USB port. The app parses those logs into a readable wash history so the owner can cross-check it against the offline register the manager maintains. If 100 kg was washed but only 80 kg recorded, the missing revenue is now visible.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'CSV Export of raw data for further analysis on Excel '
            }, {
                badge: 'Feature',
                text: 'View the daily wash load without any export'
            }, {
                badge: 'Feature',
                text: 'GUI app in C#'
            }],
        }]
    },
    {
        name: "Electrical Thief Eliminator",
        tagLine: "This device detects, locates and terminates the electricity thief from the supply line.",
        type: "ee",
        urlSlug: "electrical-electricity-thief-automatic-remover-supply-line",
        id: 10,
        technologies: ['Arduino'],
        contributionLevels: {
            'C/C++': 57,
            Hardware: 43,
        },
        details: [{
            title: 'Project Overview',
            titleIcon: 'receipt',
            paragraphs: [
                {
                    text: 'A novel system has been devised to eliminate power theft by automatic release of high voltage pulse in the transmission line in response to the command received by the remote termination unit (high voltage source) from arduino in the event of theft being detected. Due to high voltage pulse in the transmission lines, the pilferer\'s appliances drawing powers illegally by way of tapping get impaired. This operation is transient (for 1-5 seconds) and during this time the supply of voltage for the normal consumers is kept suspended. However, in case of emergency, i.e., when the normal supply cannot be disturbed, the bypass mode is activated so that consumers continue to get un-interrupted power supply, and during this period the process of theft elimination is kept suspended. The actual working of this novel system has been demonstrated by simulating the process in Proteus 8.6. The process thus developed is effective and reliable.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Visual Indication when theft is live'
            }, {
                badge: 'Security',
                text: 'Eliminator Initialization'
            }, {
                badge: 'Simulation',
                text: 'Modeling and simulation on Proteus'
            }],
        }]
    },
    {
        name: "Electrical Performance Analyser",
        tagLine: "An Arduino UNO based project for realtime data recording and analysis.",
        type: "ee",
        urlSlug: "electrical-device-performance-tracker-analyser-realtime",
        id: 11,
        technologies: ['Arduino', 'PHP'],
        contributionLevels: {
            'C/C++': 33,
            'PHP': 13,
            Hardware: 53,
        },
        sourceCode: '//github.com/ha5il/Electrical-Performance-Analyzer',
        details: [{
            title: 'Project Overview',
            titleIcon: 'receipt',
            paragraphs: [
                {
                    text: 'Electrical performance analysis includes crucial for advancement of any system in future to the necessary practical level. This project is carried out with an objective to carry out performance analysis of some electrical devices like transformer, motor, generator in terms of its speed, temperature, voltage and current the parameters of respective device is recorded using dedicated sensors deployed across the project module. The project module includes the runtime java application along with Arduino interface environment which automatically detects the faults across the electrical devices and classifies it with the fault details. Based on the specifications of the devices, the pre set value for sensors is modified using Java and Arduino interface such that it automatically detects basic faults. Moreover, analysis of continuous data collected in periodic intervals from several motors helps in improvising them to the latest industrial demand.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Simulation',
                text: 'Modeling and simulation on Proteus'
            }, {
                badge: 'Feature',
                text: 'Visual Indication of device health'
            }, {
                badge: 'Feature',
                text: 'Raw data analysis by PHP'
            }, {
                badge: 'Feature',
                text: 'Realtime serial data transfer by bluetooth module'
            }, {
                badge: 'Feature',
                text: 'Windows console app to analyse raw SD Card data'
            }],
        }]
    },
    {
        name: "Legal Remit",
        tagLine: "Remittance website for money transfers.",
        coverImage: "/project/legal-remit-nepal.JPG",
        type: "it",
        urlSlug: "legal-remit-nepal-transfer-management",
        id: 12,
        website: '//legalremit.com',
        technologies: ['Laravel', 'jQuery', 'AWS'],
        contributionLevels: {
            Design: 5,
            Backend: 74,
            Frontend: 21,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Legal Remit in one of few realtime international remit transfers working for Nepal. Transferring money is optimized with KYC, documents validation and assigning to banks. The web app also keeps record a of deposits made to banks between countries.'
                }, {
                    text: 'The app also has permission management for admin users, report comparison and remit status tracking.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Transaction Management'
            }, {
                badge: 'Security',
                text: 'Middleware Protection for admin, staff and user accounts'
            }, {
                badge: 'Marketing',
                text: 'Web Analytics'
            }, {
                badge: 'Feature',
                text: 'Banks transaction management'
            }, {
                badge: 'Development',
                text: 'Usage tracking'
            }, {
                badge: 'Feature',
                text: 'Bank staff account'
            }, {
                badge: 'Hosting',
                text: 'AWS - Elasticbeanstalk, Cloudwatch, RDS and EC2 Cron jobs'
            }, {
                badge: 'Feature',
                text: 'Banks API integration for verified money transfers to deposition.'
            }, {
                badge: 'Feature',
                text: 'Poli Payments Integration'
            }],
        }, {
            title: 'Team',
            titleIcon: 'people',
            lists: [{
                badge: 2,
                text: 'UI/UX'
            }, {
                badge: 1,
                text: 'Backend'
            }],
        }]
    }, {
        name: "Limbu Dictionary",
        tagLine: "A FREE online dictionary to quickly search Limbu meanings in English and Nepali words.",
        coverImage: "/project/limbu-dictionary.jpg",
        type: "it",
        urlSlug: "limbu-english-nepali-dictionary-free-online",
        id: 13,
        website: '//apps.apple.com/us/app/limbu-dictionary/id1491522563',
        technologies: ['React Native'],
        contributionLevels: {
            'Native Framework': 71,
            Design: 29,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'The dictionary is a simple word database served through the WordPress API. The app uses it to list posts, search them and view details, alongside some static supporting pages. It is online-only, with no offline word storage.'
                },
                {
                    text: 'This was my first Expo project. Certain elements are rendered through a WebView component, while the rest of the app is straightforward API calls and native display.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Search using API'
            }, {
                badge: 'Feature',
                text: 'Detail page with Limbu font'
            }, {
                badge: 'Feature',
                text: 'WebView-embedded sections mixed with native screens.'
            }, {
                badge: 'Publishing',
                text: 'Deploying to App Store'
            }],
        }, {
            title: 'Team',
            titleIcon: 'people',
            lists: [{
                badge: 1,
                text: 'UI/UX'
            }, {
                badge: 1,
                text: 'Backend'
            }],
        }]
    }, {
        name: "Indigo Ink",
        tagLine: "Book gallery page for book publisher with events management.",
        coverImage: "/project/indigo-ink.jpg",
        type: "it",
        urlSlug: "indigo-ink-book-publisher-nepal",
        id: 14,
        technologies: ['October CMS'],
        contributionLevels: {
            Backend: 100,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Indigo Ink book publisher comes online with a book gallery. They also have a system to publish the events they regularly organize.'
                },
                {
                    text: 'The site was built for the publisher\'s printing-press business. It is a deliberately simple October CMS build where the gallery, events and online enquiries are all manageable by the client from the backend.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Book Gallery'
            }, {
                badge: 'Feature',
                text: 'Events Management'
            }, {
                badge: 'Publishing',
                text: 'Hosting on C-Panel'
            }, {
                badge: 'Marketing',
                text: 'Online Enquiries'
            }],
        }, {
            title: 'Team',
            titleIcon: 'people',
            lists: [{
                badge: 1,
                text: 'UI/UX'
            }, {
                badge: 1,
                text: 'Backend'
            }],
        }]
    }, {
        name: "Employee Records",
        tagLine: "Vuejs based employee directory.",
        coverImage: "/project/employee-records.jpg",
        type: "it",
        urlSlug: "employee-records-directory-laravel-vuejs",
        id: 15,
        technologies: ['Vuejs', 'Laravel'],
        contributionLevels: {
            Design: 5,
            Backend: 90,
            Frontend: 70,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Internal employee directory that provides an easy and fast search of employees across the several departments of the company. It started as an in-house tool but was planned as a product that could be offered to other companies as well.'
                },
                {
                    text: 'The completed modules cover employee management (CRUD) and an organization chart visualising the company structure. Development was later paused as company priorities shifted to other work.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Backend',
                text: 'Wrote around 90% of the Laravel backend: API design, authentication with role-based access, employee data import and the admin CRUD.'
            }, {
                badge: 'Database',
                text: 'Database design'
            }, {
                badge: 'Feature',
                text: 'Organization chart module mapping employees to their departments and reporting lines.'
            }, {
                badge: 'Feature',
                text: 'Vuejs filter and vue-router management.'
            }, {
                badge: 'Storage',
                text: 'Vuex for persisting the Laravel\'s session and login check of a user has logged-in by checking to keep me signed-in.'
            }],
        }, {
            title: 'Team',
            titleIcon: 'people',
            lists: [{
                badge: 2,
                text: 'UI/UX'
            }, {
                badge: 1,
                text: 'Backend'
            }],
        }]
    }, {
        name: "Amour Production House",
        tagLine: "Production house portfolio.",
        coverImage: "/project/amour-production.jpg",
        type: "it",
        urlSlug: "amour-production-house-october-cms",
        id: 16,
        technologies: ['October CMS'],
        contributionLevels: {
            Design: 100,
            Frontend: 100,
            Backend: 100,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Website built for the Production house to highlight its portfolio. Dynamic frontend allows admin to set banners, website contents, videos. The site also includes a restricted area where the visitor has to enter access code to proceed.'
                },
                {
                    text: 'Built solo in October CMS with every piece of content editable by the client themselves from the backend, with no developer needed for day-to-day updates.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Database',
                text: 'Database design'
            }, {
                badge: 'Storage',
                text: 'Image and videos gallery.'
            }, {
                badge: 'Feature',
                text: 'Backend for managing enquiries with soft delete and all website contents.'
            }],
        }]
    }, {
        name: "ReachOn",
        tagLine: "Digital Education For All",
        coverImage: "/project/reachon.jpg",
        type: "it",
        urlSlug: "reachon-digital-education-socket-vuejs-nepal",
        id: 17,
        technologies: ['Laravel', 'Socket', 'Vuejs'],
        contributionLevels: {
            Design: 20,
            Backend: 30,
            Server: 80,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'ReachOn is the digital education platform with the vision to create an education system where every student has the same opportunities. Education is all about accessibility and equality but different student left their class with different level of understanding and face many problems with the current education system.'
                },
                {
                    text: 'Live classes stayed on Zoom and similar tools. ReachOn focused on everything around them: assignments submitted as photo uploads, and an MCQ exam engine where teachers feed in questions and schedule exams. Questions are shuffled on every attempt, and the time a student spends on each question is tracked.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Backend panel to check answer sheet'
            }, {
                badge: 'Feature',
                text: 'MCQ exam engine: teacher-fed questions, scheduled exams, per-attempt shuffling and per-question answer-time tracking.'
            }, {
                badge: 'Feature',
                text: 'Laravel Echo for notification'
            }, {
                badge: 'Feature',
                text: 'Self hosted pusher server'
            }],
        }]
    }, {
        name: "Discount Card",
        tagLine: "Discounts, Coupons and Entertainment for every age group anywhere.",
        coverImage: "/project/discount-card.jpg",
        type: "it",
        urlSlug: "nepal-discount-card-coupons",
        id: 18,
        technologies: ['CodeIgniter', 'Vuejs'],
        contributionLevels: {
            Design: 10,
            API: 60,
            Backend: 30,
            Merchant: 20,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'A subscription based redeem-card platform built for a client: restaurants, bars, clubs and resorts offer discounts to cardholders, and the system keeps track of every discount provided.'
                },
                {
                    text: 'There was no online payment gateway. The annual card subscriptions were paid offline, so the platform tracked those payments and renewals instead.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Bulk user registration and onboarding by admin.'
            }, {
                badge: 'Feature',
                text: 'Stamp-card loyalty feature for enabled merchants, e.g. buy 4 coffees and the 5th is free.'
            }, {
                badge: 'Feature',
                text: 'Backend usage reports showing which merchants provide the most discounts and benefits to cardholders.'
            }, {
                badge: 'Feature',
                text: 'Payment tracking and renewal options for the annually renewed accounts.'
            }],
        }]
    }, {
        name: "Short Vids",
        tagLine: "Short entertaining videos to make your day.",
        coverImage: "/project/short-vids.jpg",
        type: "it",
        urlSlug: "short-vids-videos-make-your-day",
        id: 19,
        technologies: ['Laravel', 'Vuejs', 'AWS'],
        contributionLevels: {
            Design: 20,
            API: 80,
            Backend: 80
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'A TikTok-inspired short video sharing app built as an internal product. The backend was optimized for AWS with content caching for faster operations, and every media transcoding step was handled by the Laravel backend itself.'
                },
                {
                    text: 'The app never took off. It stayed under a thousand users, so the project was eventually dropped. It remains a solid exercise in building a video pipeline end to end.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Video sharing as public, followers or private.'
            }, {
                badge: 'Feature',
                text: 'Media transcoding pipeline handled entirely in the Laravel backend.'
            }, {
                badge: 'Security',
                text: 'Restriction on content viewing'
            }, {
                badge: 'Hosting',
                text: 'AWS - Elasticbeanstalk, Cloudwatch and RDS'
            }],
        }]
    }, {
        name: "Tender Management",
        tagLine: "Draft, publish, bid and award for public and private tenders.",
        coverImage: "/project/strata.jpg",
        type: "it",
        urlSlug: "strata-tender-management",
        id: 20,
        technologies: ['Laravel', 'Vuejs', 'AWS'],
        contributionLevels: {
            Design: 10,
            API: 20,
            Backend: 30,
            'External API': 40
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'This includes portal for managers and contractors for tender creation and bidding. Super Admin portal is currently developed for license verification with 3rd party api and account activation.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Browser push notifications using Firebase.'
            }, {
                badge: 'Security',
                text: 'Email and OPT verification with account ban system.'
            }, {
                badge: 'Hosting',
                text: 'AWS - Elasticbeanstalk, Cloudwatch and RDS.'
            }, {
                badge: 'Feature',
                text: 'Jobs and Queue for emails and other heavy tasks.'
            }, {
                badge: 'Feature',
                text: 'Edit logs for any table using polymorphic model applied using trait to eloquent class.'
            }],
        }]
    }, {
        name: "Community Events",
        tagLine: "Create, invite and enjoy events happening in your community.",
        coverImage: "/project/community-event.jpg",
        type: "it",
        urlSlug: "community-events",
        id: 21,
        technologies: ['Spring Boot', 'React Native', 'Expo', 'AWS', 'Firebase'],
        contributionLevels: {
            Design: 5,
            Backend: 20,
            Frontend: 70,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'Expo managed React Native app built for a client, letting people create events and share them with their community. A Spring Boot REST API hosted on AWS serves the mobile app, while the in-app chat runs on Firebase Realtime Database.'
                },
                {
                    text: 'Events can be shared to social media through deep links: the shared URL opens the event directly in the app when installed, and falls back to a website showing the event details otherwise.'
                }
            ],
        }, {
            title: 'Features',
            titleIcon: 'stars',
            lists: [{
                badge: 'Feature',
                text: 'Upcoming and highlighted events feed for discovering what is happening in the community.'
            }, {
                badge: 'Feature',
                text: 'Deep-linked social sharing: event URLs open in the app or fall back to the event page on the website.'
            }, {
                badge: 'Feature',
                text: 'Automatic reminder notifications a day before the event and again on the event date.'
            }, {
                badge: 'Feature',
                text: 'Event locations on a map; tapping the address hands off to Apple Maps or Google Maps for navigation.'
            }, {
                badge: 'Feature',
                text: 'Real-time chat between attendees built on Firebase Realtime Database.'
            }, {
                badge: 'Backend',
                text: 'Admin panel for uploading event media such as banners and setting the event location.'
            }],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Frontend',
                text: 'Wrote around 70% of the mobile app and website code, including the custom UI design and animations, which were the trickiest part of the interface work.'
            }, {
                badge: 'Feature',
                text: 'Implemented the real-time chat and kept notifications reliably in sync with event and chat state.'
            }, {
                badge: 'Backend',
                text: 'Contributed around 20% of the Spring Boot API service powering the app.'
            }],
        }]
    }, {
        name: "VoIP Calls",
        tagLine: "Local IP based call app",
        coverImage: "/project/voip-calls.jpg",
        type: "it",
        urlSlug: "voip-calls",
        id: 22,
        technologies: ['React Native', 'Expo', 'Swift', 'Java'],
        contributionLevels: {
            MobileApp: 100,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'App is used for establishing VoIP calls between users in the local network in react native, backed by an Asterisk server. A prototype for the same using WebRTC was also built.'
                },
                {
                    text: 'The calls run through a commercial SIP SDK that only ships as native Android and iOS libraries, so I wrote a custom Expo module wrapping the SDK (Java on Android and Swift on iOS) to expose it to React Native.'
                },
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Security',
                text: 'SSL certificate Pinning'
            }, {
                badge: 'Feature',
                text: 'Peer to peer video/audio call using WebRTC (Prototype developed)'
            }, {
                badge: 'Feature',
                text: 'Sip-based local audio call'
            }],
        }]
    }, {
        name: "BriefBoard",
        tagLine: "Your key metrics at a glance in a premium mobile KPI dashboard.",
        coverImage: "/project/briefboard.jpg",
        type: "it",
        urlSlug: "briefboard-kpi-dashboard-mobile-app",
        id: 23,
        website: '//apps.apple.com/id/app/briefboard/id6757684014',
        technologies: ['React Native', 'Expo'],
        contributionLevels: {
            Design: 80,
            MobileApp: 100,
            Backend: 60,
        },
        details: [{
            title: 'Overview',
            titleIcon: 'assignment',
            paragraphs: [
                {
                    text: 'BriefBoard is a premium mobile dashboard app that transforms complex business data into accessible insights at a glance. Engineered for non-technical users while leveraging advanced mobile design patterns, it simplifies performance monitoring for teams across SaaS, Retail, Healthcare, Fintech, and Logistics.'
                },
                {
                    text: 'Available on both iOS and Android, BriefBoard features home and lock screen widgets, morning brief notifications with prioritized actions, smart threshold alerts, and full offline mode with sync timestamps.'
                }
            ],
        }, {
            title: 'My Highlighted Tasks',
            titleIcon: 'code',
            lists: [{
                badge: 'Feature',
                text: 'Home and Lock Screen widgets (Today\'s Snapshot, Alerts Overview, Target Progress Ring)'
            }, {
                badge: 'Feature',
                text: 'Morning Brief: daily scheduled summaries with 1-3 recommended priority actions'
            }, {
                badge: 'Feature',
                text: 'Smart threshold alerts when metrics shift significantly'
            }, {
                badge: 'Feature',
                text: 'Offline mode with dashboard accessibility and sync timestamps'
            }, {
                badge: 'Feature',
                text: 'Selectable theme packs (Enterprise Dark, Healthcare Light)'
            }, {
                badge: 'Publishing',
                text: 'Published to App Store and Google Play Store'
            }, {
                badge: 'Feature',
                text: 'Custom Expo native modules for platform-specific integrations'
            }],
        }]
    }
];

export const projectsMixins = {
    methods: {
        getAllProjects() {
            return shuffle(projects.map(row => pick(row, [
                'name', 'tagLine', 'coverImage', 'technologies',
                'type', 'urlSlug', 'id', 'contributionLevels'
            ])));
        },
        getProjectUrlSlug(projectId) {
            let returnData = null;
            projects.forEach(project => {
                if (project['id'] == projectId) {
                    returnData = project['urlSlug'];
                }
            });
            return returnData;
        },
        getProjectDetails(projectId) {
            let returnData = null;
            projects.forEach(project => {
                if (project['id'] == projectId) {
                    returnData = project;
                }
            });
            return returnData;
        },
        getVariant(type) {
            switch (type) {
                case 'Design':
                case 'Feature':
                case 'C/C++':
                case 'C++':
                    return 'info';
                case 'Backend':
                case 'Marketing':
                    return 'warning';
                case 'Frontend':
                case 'C#':
                    return 'primary';
                case 'Security':
                case 'Hardware':
                    return 'danger';
                default:
                    return 'dark';
            }
        },
        // "<name>: <tagLine> | Hasil Paudyal", dropping the tagline when the
        // result would overrun what result pages display (~65 chars).
        getProjectPageTitle(projectId) {
            const project = projects.find(p => p.id == projectId);
            if (!project) return 'Project | Hasil Paudyal';
            const base = `${project.name} | Hasil Paudyal`;
            const tagLine = (project.tagLine || '').replace(/[.!]+$/, '');
            const withTag = `${project.name}: ${tagLine} | Hasil Paudyal`;
            return tagLine && withTag.length <= 65 ? withTag : base;
        },
        getProjectPageDescription(projectId) {
            let returnData = null;
            projects.forEach(project => {
                if (project['id'] == projectId) {
                    project['details'].forEach(detail => {
                        if (detail.paragraphs) {
                            returnData = detail['paragraphs'][0]['text'];
                        }
                    });
                }
            });
            var trimmedString = returnData.substr(0, 158);
            trimmedString = trimmedString.substr(0, Math.min(trimmedString.length, trimmedString.lastIndexOf(" ")))
            return trimmedString;
        },
        getProjectTechnologies() {
            let returnData = [];
            projects.forEach(project => {
                project['technologies'].forEach(tech => {
                    let dupliFound = false;
                    returnData.forEach(dupliCheck => {
                        if (dupliCheck['tech'] == tech) {
                            dupliCheck['projCount']++;
                            dupliFound = true;
                        }
                    });
                    if (!dupliFound) {
                        returnData.push({
                            'tech': tech,
                            'projCount': 1,
                        });
                    }
                });
            });
            return new Set(returnData);
        }
    }
}

function pick(obj, keys) {
    return keys.map(k => k in obj ? { [k]: obj[k] } : {}).reduce((res, o) => Object.assign(res, o), {});
}
