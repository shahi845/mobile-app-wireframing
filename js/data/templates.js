/**
 * Default Project Templates & Datasets
 * Covers UX Research, Personas, User Flows, and Multi-screen Low-Fi Wireframes
 */

export const DEFAULT_TEMPLATES = {
  ecobite: {
    id: 'ecobite',
    name: 'EcoBite - Surplus Food Sharing App',
    tagline: 'Connecting local bakeries & restaurants with neighbors to reduce food waste.',
    category: 'Sustainability & Community',
    research: {
      problemStatement: 'Urban residents want affordable, high-quality meals, while local eateries discard hundreds of edible meals daily due to lack of an effortless, real-time localized distribution channel.',
      targetAudience: 'College students, budget-conscious young professionals, and eco-friendly urbanites aged 18-35.',
      methodology: 'Conducted 14 semi-structured interviews and an online survey (n=85) across urban foodies and local bakery managers.',
      keyInsights: [
        {
          id: 'ins-1',
          title: 'Time-sensitive discovery',
          detail: '78% of users want push alerts when bakeries near their walking commute post surplus bags between 5-8 PM.',
          tag: 'Feature Priority: High'
        },
        {
          id: 'ins-2',
          title: 'Dietary transparency',
          detail: '64% hesitate to buy mystery surprise bags without clear allergen or vegetarian/vegan indicators.',
          tag: 'Trust & Safety'
        },
        {
          id: 'ins-3',
          title: 'Quick 2-tap reserve & pickup',
          detail: 'Users need instant reserve with in-app barcode redemption to avoid awkward in-store interactions.',
          tag: 'Friction Reduction'
        }
      ],
      painPoints: [
        { id: 'pp-1', category: 'Price & Waste', text: 'Good restaurant food is expensive, yet tons gets thrown away every evening.' },
        { id: 'pp-2', category: 'Convenience', text: 'Uncertainty about what is available and when pickup windows close.' },
        { id: 'pp-3', category: 'Checkout Friction', text: 'Complicated checkout flows deter quick spur-of-the-moment purchases.' }
      ],
      povStatement: 'Budget-conscious urbanites NEED a simple way to discover and claim freshly discounted surplus food nearby BECAUSE they want to save money and prevent waste without sacrificing meal quality.'
    },
    personas: [
      {
        id: 'per-1',
        name: 'Maya Lin',
        role: 'Graduate Student & Foodie',
        avatar: '👩‍🎓',
        age: 24,
        location: 'Downtown Seattle',
        techSavvy: 'Very High',
        bio: 'Maya studies environmental science on a tight stipend. She loves artisanal pastries and healthy dining, but restaurant prices strain her budget.',
        goals: [
          'Save money on dinner after evening library sessions',
          'Support local independent bakeries and cafes',
          'Reduce personal environmental footprint'
        ],
        frustrations: [
          'High grocery delivery markups & service fees',
          'Not knowing which stores have surplus until walking in',
          'Missing out on limited pickup windows'
        ],
        empathyMap: {
          says: ['"I hate seeing good bread thrown in the dumpster at closing time."', '"Is there anything vegetarian available right now?"'],
          thinks: ['"I hope the pickup process isn’t awkward."', '"I can get high-end bakery goods at 70% off!"'],
          does: ['Checks food apps at 5:30 PM on bus ride home', 'Filters listings within 10-min walking radius'],
          feels: ['Guilt over food waste', 'Excitement when snagging a great mystery box', 'Rushed if pickup window is narrow']
        }
      },
      {
        id: 'per-2',
        name: 'Carlos Mendez',
        role: 'Artisan Bakery Owner',
        avatar: '👨‍🍳',
        age: 42,
        location: 'Capitol Hill',
        techSavvy: 'Moderate',
        bio: 'Carlos runs a popular sourdough bakery. By 6 PM, he consistently has 15-25 fresh loaves and pastries left over that cannot be sold the next day.',
        goals: [
          'Recoup ingredient costs on leftover batch items',
          'Introduce new neighborhood customers to his bakery',
          'Zero daily bakery trash bags'
        ],
        frustrations: [
          'Complex point-of-sale inventory adjustments',
          'No-show customers who reserve but never pick up',
          'Lengthy daily administrative app tasks'
        ],
        empathyMap: {
          says: ['"It breaks my heart to throw out sourdough we spent 24 hours fermenting."', '"I need listing surplus to take under 30 seconds."'],
          thinks: ['"Maybe these budget buyers will become regular morning coffee patrons."', '"Is this customer showing a valid paid voucher?"'],
          does: ['Sets surplus bag count on phone at 5 PM', 'Scans customer QR code at front counter in 3 seconds'],
          feels: ['Proud of zero-waste kitchen', 'Relieved when evening inventory clears out quickly']
        }
      }
    ],
    userFlows: {
      title: 'Primary User Flow: Discover, Reserve & Collect Surplus Food Bag',
      nodes: [
        { id: 'n1', type: 'start', label: 'App Launch / Nearby Map View', x: 50, y: 140, screenRef: 'screen-1' },
        { id: 'n2', type: 'action', label: 'Filter by Dietary & Walking Distance', x: 250, y: 140, screenRef: 'screen-1' },
        { id: 'n3', type: 'screen', label: 'View Store & Surprise Bag Details', x: 470, y: 140, screenRef: 'screen-2' },
        { id: 'n4', type: 'decision', label: 'Bag Available & In Pickup Time?', x: 690, y: 140 },
        { id: 'n5', type: 'action', label: 'Select 1-Click Pay & Reserve', x: 690, y: 280, screenRef: 'screen-3' },
        { id: 'n6', type: 'screen', label: 'Order Confirmed & Digital Pickup Pass', x: 470, y: 280, screenRef: 'screen-4' },
        { id: 'n7', type: 'end', label: 'In-Store QR Scan & Food Collected', x: 250, y: 280 },
        { id: 'n8', type: 'action', label: 'Notify Me When Available', x: 910, y: 140 }
      ],
      connections: [
        { from: 'n1', to: 'n2', label: 'Browse' },
        { from: 'n2', to: 'n3', label: 'Tap Card' },
        { from: 'n3', to: 'n4', label: 'Check Stock' },
        { from: 'n4', to: 'n5', label: 'Yes (Available)' },
        { from: 'n4', to: 'n8', label: 'Sold Out' },
        { from: 'n5', to: 'n6', label: 'Payment Success' },
        { from: 'n6', to: 'n7', label: 'Arrive at Store' }
      ]
    },
    wireframes: [
      {
        id: 'screen-1',
        title: 'Explore & Feed',
        subtitle: 'Discovery map & surplus feed',
        elements: [
          { id: 'el-1', type: 'appbar', x: 20, y: 20, width: 335, height: 44, title: 'EcoBite', showProfile: true, showLocation: 'Seattle, WA ▾' },
          { id: 'el-2', type: 'searchbar', x: 20, y: 74, width: 335, height: 40, placeholder: 'Search bakeries, cafes, groceries...' },
          { id: 'el-3', type: 'filterchips', x: 20, y: 124, width: 335, height: 32, items: ['Near Me (0.5mi)', 'Vegetarian', 'Under $6', 'Pickup Now'] },
          { id: 'el-4', type: 'card', x: 20, y: 168, width: 335, height: 180, title: 'Artisan Sourdough Bakery', subtitle: 'Surprise Bag: Pastries & Loaves', price: '$4.99', origPrice: '$16.00', time: 'Pickup: 6:00 PM - 7:30 PM', badge: '3 left', hotspotTo: 'screen-2' },
          { id: 'el-5', type: 'card', x: 20, y: 360, width: 335, height: 180, title: 'Green Roots Organic Cafe', subtitle: 'Fresh Salad & Sandwich Bowl', price: '$5.50', origPrice: '$15.00', time: 'Pickup: 7:00 PM - 8:30 PM', badge: '1 left', hotspotTo: 'screen-2' },
          { id: 'el-6', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Explore', tabs: ['Explore', 'Favorites', 'Orders', 'Profile'] }
        ]
      },
      {
        id: 'screen-2',
        title: 'Store & Bag Detail',
        subtitle: 'Surprise bag specs & allergy tags',
        elements: [
          { id: 'el-10', type: 'appbar-back', x: 20, y: 20, width: 335, height: 44, title: 'Store Details', backTo: 'screen-1' },
          { id: 'el-11', type: 'image-placeholder', x: 20, y: 74, width: 335, height: 160, label: 'Bakery Storefront Photo' },
          { id: 'el-12', type: 'text-block', x: 20, y: 246, width: 335, height: 60, heading: 'Artisan Sourdough Bakery', subtext: '⭐️ 4.9 (128 reviews) • 0.3 miles away\nCapitol Hill, Seattle' },
          { id: 'el-13', type: 'info-box', x: 20, y: 316, width: 335, height: 95, title: 'What could be in your Surprise Bag?', content: 'May contain fresh sourdough, almond croissants, cinnamon swirls & savory focaccia. Certified Vegetarian.' },
          { id: 'el-14', type: 'pickup-pill', x: 20, y: 422, width: 335, height: 48, label: '🕒 Pickup Today: 6:00 PM - 7:30 PM' },
          { id: 'el-15', type: 'price-summary', x: 20, y: 480, width: 335, height: 60, price: '$4.99', origPrice: '$16.00 value', savings: 'Save 68%' },
          { id: 'el-16', type: 'primary-button', x: 20, y: 555, width: 335, height: 48, label: 'Reserve Surprise Bag • $4.99', hotspotTo: 'screen-3' },
          { id: 'el-17', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Explore', tabs: ['Explore', 'Favorites', 'Orders', 'Profile'] }
        ]
      },
      {
        id: 'screen-3',
        title: 'Instant Checkout',
        subtitle: '1-click payment & pickup rules',
        elements: [
          { id: 'el-20', type: 'appbar-back', x: 20, y: 20, width: 335, height: 44, title: 'Confirm & Reserve', backTo: 'screen-2' },
          { id: 'el-21', type: 'summary-card', x: 20, y: 74, width: 335, height: 100, item: '1x Pastry Surprise Bag', store: 'Artisan Sourdough Bakery', total: '$4.99' },
          { id: 'el-22', type: 'pickup-notice', x: 20, y: 186, width: 335, height: 90, heading: '⚠️ Bring your own bag reminder', text: 'Help us stay eco-friendly! Please bring a reusable tote when collecting your items.' },
          { id: 'el-23', type: 'payment-selector', x: 20, y: 288, width: 335, height: 130, selected: 'Apple Pay / Google Pay', options: ['Apple Pay •••• 4242', 'Credit Card (Visa)', 'EcoCredits Balance ($12.50)'] },
          { id: 'el-24', type: 'price-breakdown', x: 20, y: 430, width: 335, height: 80, subtotal: '$4.99', taxes: '$0.45', total: '$5.44' },
          { id: 'el-25', type: 'primary-button', x: 20, y: 530, width: 335, height: 52, label: 'Slide or Tap to Pay $5.44', hotspotTo: 'screen-4' }
        ]
      },
      {
        id: 'screen-4',
        title: 'Active Digital Pass',
        subtitle: 'In-store QR code & live countdown',
        elements: [
          { id: 'el-30', type: 'appbar', x: 20, y: 20, width: 335, height: 44, title: 'Ready for Pickup', showDone: 'Done', hotspotTo: 'screen-1' },
          { id: 'el-31', type: 'success-banner', x: 20, y: 74, width: 335, height: 70, title: 'Bag Reserved Successfully! 🎉', timeRemaining: 'Pickup closes in 1h 24m' },
          { id: 'el-32', type: 'qr-card', x: 20, y: 156, width: 335, height: 260, store: 'Artisan Sourdough Bakery', orderNumber: '#EB-88219', pinCode: 'PIN: 7492' },
          { id: 'el-33', type: 'directions-button', x: 20, y: 428, width: 335, height: 46, label: '📍 Get Directions (0.3 mi)' },
          { id: 'el-34', type: 'secondary-button', x: 20, y: 486, width: 335, height: 44, label: 'View Receipt & Details', hotspotTo: 'screen-1' },
          { id: 'el-35', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Orders', tabs: ['Explore', 'Favorites', 'Orders', 'Profile'], hotspotTo: 'screen-1' }
        ]
      }
    ]
  },
  pulsefit: {
    id: 'pulsefit',
    name: 'PulseFit - Micro Workout Companion',
    tagline: '3-to-5 minute guided desk mobility routines for busy creators.',
    category: 'Health & Wellness',
    research: {
      problemStatement: 'Remote workers develop chronic back & neck stiffness from prolonged sitting, but struggle to carve out 45-minute gym blocks during heavy workdays.',
      targetAudience: 'Software developers, designers, and office workers sitting 8+ hours daily.',
      methodology: 'Conducted 10 ergonomic workstation interviews and 60 user habit surveys.',
      keyInsights: [
        {
          id: 'ins-p1',
          title: 'Zero Equipment Barrier',
          detail: '88% of users abandon daytime workouts if they need to change into gym clothing or grab weights.',
          tag: 'Usability'
        },
        {
          id: 'ins-p2',
          title: 'Micro 3-Minute Duration',
          detail: 'Users are 4x more likely to stretch consistently if workouts are under 4 minutes with countdown cues.',
          tag: 'Habit Formation'
        }
      ],
      painPoints: [
        { id: 'pp-p1', category: 'Time', text: 'Cannot stop for 45 minutes without breaking focus.' },
        { id: 'pp-p2', category: 'Stiffness', text: 'Shoulder tightness and lower back fatigue by 3 PM.' }
      ],
      povStatement: 'Desk workers NEED rapid 3-minute posture and mobility routines BECAUSE they want to stay pain-free without derailing productive work hours.'
    },
    personas: [
      {
        id: 'per-p1',
        name: 'Jordan Reed',
        role: 'Senior Product Designer',
        avatar: '👨‍💻',
        age: 31,
        location: 'Austin, TX',
        techSavvy: 'High',
        bio: 'Jordan sits at a desk for 9 hours daily. He frequently gets neck tension and seeks effortless micro-stretches between design sprints.',
        goals: ['Eliminate 3 PM neck cramps', 'Simple 3-minute desk routines', 'Keep a daily movement streak'],
        frustrations: ['Complicated fitness apps with 40 min videos', 'Loud audio cues during office hours'],
        empathyMap: {
          says: ['"I just want my neck to stop hurting without changing clothes."'],
          thinks: ['"If this takes more than 3 minutes, I won’t do it."'],
          does: ['Sits in chair for 6 hours straight', 'Takes brief water breaks'],
          feels: ['Stiff and mentally fatigued', 'Guilty for not moving enough']
        }
      }
    ],
    userFlows: {
      title: 'Primary Flow: Launch Quick Desk Neck & Shoulder Routine',
      nodes: [
        { id: 'pn1', type: 'start', label: 'Posture Reminder / Launch', x: 60, y: 140, screenRef: 'pscreen-1' },
        { id: 'pn2', type: 'action', label: 'Select 3-Min Desk Relief', x: 280, y: 140, screenRef: 'pscreen-1' },
        { id: 'pn3', type: 'screen', label: 'Guided Stretch Player', x: 500, y: 140, screenRef: 'pscreen-2' },
        { id: 'pn4', type: 'end', label: 'Streak Saved & Session Done', x: 720, y: 140 }
      ],
      connections: [
        { from: 'pn1', to: 'pn2', label: 'Quick Start' },
        { from: 'pn2', to: 'pn3', label: 'Start 3m Routine' },
        { from: 'pn3', to: 'pn4', label: 'Complete Exercise' }
      ]
    },
    wireframes: [
      {
        id: 'pscreen-1',
        title: 'Today Dashboard',
        subtitle: 'Quick routines & posture streak',
        elements: [
          { id: 'pel-1', type: 'appbar', x: 20, y: 20, width: 335, height: 44, title: 'PulseFit', showProfile: true, showLocation: 'Streak: 🔥 5 Days' },
          { id: 'pel-2', type: 'card', x: 20, y: 74, width: 335, height: 130, title: '⚡️ 3-Min Neck & Shoulder Reset', subtitle: '3 Gentle Exercises • No Equipment • Silent', badge: 'Recommended', hotspotTo: 'pscreen-2' },
          { id: 'pel-3', type: 'card', x: 20, y: 216, width: 335, height: 130, title: '🦵 4-Min Hip Opener for Chair Sitters', subtitle: 'Loosen tight hamstrings and hips', badge: 'Popular', hotspotTo: 'pscreen-2' },
          { id: 'pel-4', type: 'card', x: 20, y: 358, width: 335, height: 130, title: '👀 2-Min 20/20/20 Eye Relief', subtitle: 'Reduce digital screen eye strain', badge: 'Quick', hotspotTo: 'pscreen-2' },
          { id: 'pel-5', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Today', tabs: ['Today', 'Routines', 'Progress', 'Settings'] }
        ]
      },
      {
        id: 'pscreen-2',
        title: 'Active Stretch Player',
        subtitle: 'Visual timer & posture instructions',
        elements: [
          { id: 'pel-10', type: 'appbar-back', x: 20, y: 20, width: 335, height: 44, title: 'Neck & Upper Back Reset', backTo: 'pscreen-1' },
          { id: 'pel-11', type: 'image-placeholder', x: 20, y: 74, width: 335, height: 220, label: 'Chin Tucks & Shoulder Rolls (Animation)' },
          { id: 'pel-12', type: 'text-block', x: 20, y: 308, width: 335, height: 80, heading: 'Step 1 of 3: Seated Chin Retraction', subtext: 'Sit tall. Pull your chin straight back as if making a gentle double chin. Hold 5s. Repeat 6 times.' },
          { id: 'pel-13', type: 'pickup-pill', x: 20, y: 400, width: 335, height: 50, label: '⏱ Time Left: 00:45s' },
          { id: 'pel-14', type: 'primary-button', x: 20, y: 520, width: 335, height: 50, label: 'Next Exercise (2/3) →', hotspotTo: 'pscreen-1' }
        ]
      }
    ]
  }
};
