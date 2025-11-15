export type Project = {
  id: string
  title: string
  client?: string
  role: string
  year: string
  location?: string
  description: string
  extendedDescription: string
  imageUrl: string
  tags: string[]
  equipment?: string[]
  approach?: string
  challenges?: string
  outcome?: string
}

export const projects: Project[] = [
  {
    id: 'muse-haus-ss25',
    title: 'Muse Haus SS25',
    client: 'Muse Haus',
    role: 'Director of Photography',
    year: '2024',
    location: 'Sofia, Bulgaria',
    description:
      'Fashion film exploring the intersection of urban architecture and soft textiles, shot across multiple locations in Sofia.',
    extendedDescription:
      'This project required a delicate balance between architectural precision and the fluidity of fashion movement. We worked with a minimal crew to maintain intimacy while capturing the essence of the collection. The approach focused on natural light enhancement, using practical sources and subtle LED fills to maintain the soft, pastel palette that defines the brand aesthetic. We shot primarily on location, utilizing the unique geometry of Sofia\'s modernist buildings as both backdrop and character. The challenge was maintaining visual consistency across multiple shooting days with varying weather conditions, which we solved through careful color science and LUT development. The final piece successfully communicated the brand\'s vision of effortless elegance through carefully composed frames that feel both structured and organic.',
    imageUrl:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    tags: ['Fashion', 'Commercial', 'Arri Alexa'],
    equipment: ['Arri Alexa Mini LF', 'Cooke Speed Panchro', 'Wireless Follow Focus'],
    approach:
      'Natural light enhancement with practical sources, minimal crew setup for intimate shooting environment, location-based production across Sofia.',
    challenges:
      'Maintaining visual consistency across multiple shooting days with varying weather conditions, balancing architectural precision with fashion movement.',
    outcome:
      'Successfully delivered a cohesive fashion film that communicates the brand\'s vision of effortless elegance through structured yet organic compositions.',
  },
  {
    id: 'azure-lines-lookbook',
    title: 'Azure Lines Lookbook',
    client: 'Azure Lines',
    role: 'Cinematographer',
    year: '2024',
    location: 'Lisbon, Portugal',
    description:
      'Editorial lookbook capturing coastal light and minimalist design, blending documentary sensibility with commercial precision.',
    extendedDescription:
      'Shot over three days in Lisbon, this project demanded an understanding of coastal light patterns and how they interact with fabric textures. We established a workflow that allowed for rapid location changes while maintaining color consistency. The approach emphasized handheld intimacy combined with carefully composed static frames, creating a rhythm that feels both spontaneous and intentional. We worked closely with the stylist to understand how different materials would respond to various lighting conditions, pre-visualizing each look to maximize our shooting efficiency. The coastal environment presented unique challenges with rapidly changing light and wind conditions, which we navigated by establishing a flexible shooting schedule and maintaining a compact, mobile setup. The final lookbook successfully captures the brand\'s minimalist aesthetic while showcasing the collection in a way that feels both editorial and accessible.',
    imageUrl:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Fashion', 'Editorial', 'Location'],
    equipment: ['Sony FX6', 'Zeiss CP.3', 'Gimbal Stabilization'],
    approach:
      'Handheld intimacy combined with static compositions, rapid location changes with color consistency, understanding fabric-light interactions.',
    challenges:
      'Rapidly changing coastal light and wind conditions, maintaining visual consistency across multiple locations and shooting times.',
    outcome:
      'Delivered a cohesive lookbook that captures the brand\'s minimalist aesthetic while showcasing the collection in an editorial yet accessible manner.',
  },
  {
    id: 'quiet-craft-documentary',
    title: 'Quiet Craft',
    client: 'Quiet Craft Studios',
    role: 'Director / Cinematographer',
    year: '2024',
    location: 'Vienna, Austria',
    description:
      'Intimate documentary portrait of independent artisans, exploring the relationship between craft, time, and material.',
    extendedDescription:
      'This personal project evolved from a series of conversations with makers across Vienna who maintain traditional techniques in a modern context. The approach was entirely vérité, with no scripted moments, allowing the subjects to guide the narrative through their natural interactions with their craft. We shot over several months, building trust and understanding with each artisan, which allowed us to capture moments of genuine focus and reflection. The challenge was creating visual interest in what are essentially repetitive, meditative processes, which we solved through careful attention to composition, texture, and the subtle changes in light throughout the day. We used primarily available light, supplementing only when necessary to maintain exposure consistency. The editing process became a collaboration with the subjects themselves, ensuring their stories were told authentically. The final piece serves as both a portrait of individual makers and a broader meditation on the value of slow, intentional creation in an accelerated world.',
    imageUrl:
      'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=1200&q=80',
    tags: ['Documentary', 'Independent', 'Vérité'],
    equipment: ['Super 16mm', 'Handheld', 'Natural Light'],
    approach:
      'Vérité filmmaking with no scripted moments, building trust over months of shooting, allowing subjects to guide the narrative naturally.',
    challenges:
      'Creating visual interest in repetitive, meditative processes, maintaining exposure consistency with primarily available light.',
    outcome:
      'Created an authentic portrait of individual makers that serves as a meditation on slow, intentional creation in an accelerated world.',
  },
  {
    id: 'kino-sofia-short',
    title: 'Kino Sofia Short Film',
    client: 'Kino Sofia',
    role: 'Director of Photography',
    year: '2023',
    location: 'Sofia, Bulgaria',
    description:
      'Narrative short exploring memory and place, utilizing both digital and analog capture to create a layered visual language.',
    extendedDescription:
      'This narrative project required a visual approach that could support the story\'s non-linear structure, moving between past and present, memory and reality. We developed a dual-camera workflow, shooting key memory sequences on Super 16mm for texture and grain, while using digital for present-day scenes. This created a visual distinction that helps guide the audience through the temporal shifts in the narrative. The approach involved extensive pre-production planning to ensure both formats would cut together seamlessly, including careful color science work to create a unified palette. We worked with a small, dedicated crew that allowed for intimate collaboration and quick decision-making on set. The challenge was maintaining narrative clarity while allowing for visual experimentation, which we achieved through close collaboration with the director in developing a visual language that serves the story. The final film successfully uses its visual approach to enhance the emotional journey of the protagonist.',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    tags: ['Narrative', 'Short Film', 'Hybrid Format'],
    equipment: ['Arri Alexa', 'Super 16mm', 'Mixed Format'],
    approach:
      'Dual-camera workflow with Super 16mm for memory sequences and digital for present-day, creating visual distinction for temporal shifts.',
    challenges:
      'Maintaining narrative clarity while allowing visual experimentation, ensuring seamless cuts between analog and digital formats.',
    outcome:
      'Delivered a visually rich short film that uses its hybrid format approach to enhance the emotional journey and narrative structure.',
  },
  {
    id: 'neon-ballet',
    title: 'Neon Ballet',
    role: 'Cinematographer',
    year: '2024',
    location: 'Berlin, Germany',
    description:
      'Experimental dance film exploring movement and light, shot in a converted warehouse space with custom LED installations.',
    extendedDescription:
      'This experimental project pushed the boundaries of what\'s possible with practical lighting and movement. We collaborated with a lighting designer to create custom LED installations that could respond to the choreography, creating a dialogue between dancer and environment. The approach was highly collaborative, with the choreographer, lighting designer, and camera operator working in real-time to develop sequences. We shot over multiple nights, allowing time for experimentation and refinement of each sequence. The challenge was capturing the fluidity of movement while maintaining exposure in an environment with constantly changing light, which we solved through careful camera settings and a responsive shooting approach. We used a combination of handheld and stabilized shots to match the energy of the performance, creating a visual rhythm that complements the choreography. The final piece successfully captures the ephemeral quality of the performance while creating a lasting visual document.',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    tags: ['Experimental', 'Dance', 'LED Lighting'],
    equipment: ['Sony FX6', 'Custom LED', 'Gimbal & Handheld'],
    approach:
      'Collaborative real-time development with choreographer and lighting designer, custom LED installations responding to movement.',
    challenges:
      'Capturing fluid movement while maintaining exposure in constantly changing light, matching visual rhythm to choreography.',
    outcome:
      'Created an experimental dance film that captures the ephemeral quality of performance while creating a lasting visual document.',
  },
  {
    id: 'run-gun-doc',
    title: 'Run & Gun Documentary',
    role: 'Cinematographer',
    year: '2024',
    location: 'Multiple Locations',
    description:
      'Traveling documentary following independent artists across Europe, shot with minimal equipment for maximum mobility.',
    extendedDescription:
      'This project required a completely mobile approach, traveling with a minimal kit that could be set up quickly in any environment. We developed a workflow that prioritized speed and flexibility while maintaining visual quality, using a single camera and lens combination that could handle most situations. The approach was entirely reactive, following the subjects as they moved through their daily lives, which required constant attention and quick decision-making. We shot in a variety of conditions, from intimate indoor spaces to large outdoor events, always adapting to available light and space constraints. The challenge was maintaining visual consistency across such varied environments while working with minimal control, which we achieved through careful color science and a consistent shooting approach. We worked closely with the director to understand the story beats, allowing us to anticipate moments and be in the right place at the right time. The final documentary successfully captures the energy and authenticity of the subjects while maintaining a cohesive visual language throughout.',
    imageUrl:
      'https://images.unsplash.com/photo-1500534314215-6312f390df76?auto=format&fit=crop&w=1200&q=80',
    tags: ['Documentary', 'Travel', 'Minimal Kit'],
    equipment: ['Sony FX6', 'Single Lens Setup', 'Portable Audio'],
    approach:
      'Completely mobile workflow with minimal kit, reactive shooting following subjects, adapting to varied conditions and available light.',
    challenges:
      'Maintaining visual consistency across varied environments with minimal control, being in the right place at the right time.',
    outcome:
      'Delivered a cohesive documentary that captures the energy and authenticity of subjects while maintaining visual consistency throughout.',
  },
  {
    id: 'berlin-portraits',
    title: 'Berlin Portraits',
    role: 'Director of Photography',
    year: '2023',
    location: 'Berlin, Germany',
    description:
      'Editorial portrait series exploring identity and place, shot across various neighborhoods in Berlin.',
    extendedDescription:
      'This portrait series required a deep understanding of how environment and subject interact to create meaning. We worked with each subject to find locations that resonated with their personal story, using the city as both backdrop and character. The approach emphasized natural light and practical sources, creating portraits that feel both intimate and expansive. We shot over several weeks, allowing time to build rapport with each subject and understand their relationship to their chosen location. The challenge was creating visual variety while maintaining a cohesive series, which we achieved through careful attention to composition, color palette, and the relationship between subject and environment. We used a consistent camera and lens combination to maintain visual unity, while allowing each portrait to have its own character based on location and subject. The final series successfully captures both individual identity and the broader character of Berlin as a city of diverse stories.',
    imageUrl:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Portrait', 'Editorial', 'Location'],
    equipment: ['Arri Alexa Mini', 'Zeiss CP.3', 'Natural Light'],
    approach:
      'Location-based portraits using city as character, natural light emphasis, building rapport with subjects over extended shooting period.',
    challenges:
      'Creating visual variety while maintaining cohesive series, balancing individual character with overall visual unity.',
    outcome:
      'Created a portrait series that captures both individual identity and the broader character of Berlin as a city of diverse stories.',
  },
  {
    id: 'city-pulse',
    title: 'City Pulse',
    role: 'Cinematographer',
    year: '2024',
    location: 'Sofia, Bulgaria',
    description:
      'Urban exploration film capturing the rhythm of city life, utilizing time-lapse and real-time cinematography.',
    extendedDescription:
      'This project explored the relationship between time and urban space, using a combination of time-lapse and real-time cinematography to create a layered portrait of the city. We developed a shooting schedule that allowed us to capture the city at various times of day and in different weather conditions, building a comprehensive visual library. The approach required both technical precision for time-lapse sequences and intuitive responsiveness for real-time shooting, creating a workflow that could accommodate both. We worked with a small team that could move quickly through the city, capturing moments as they occurred while also setting up for planned time-lapse sequences. The challenge was creating a cohesive piece from such varied material, which we achieved through careful editing and color grading that unified the different shooting approaches. The final film successfully captures both the constant motion of urban life and the quieter moments that exist within it.',
    imageUrl:
      'https://images.unsplash.com/photo-1500534314215-6312f390df76?auto=format&fit=crop&w=1200&q=80',
    tags: ['Urban', 'Time-lapse', 'Experimental'],
    equipment: ['Sony FX6', 'Time-lapse Rig', 'Gimbal'],
    approach:
      'Combination of time-lapse and real-time cinematography, comprehensive shooting schedule across various times and conditions.',
    challenges:
      'Creating cohesive piece from varied material, balancing technical precision with intuitive responsiveness.',
    outcome:
      'Delivered an urban exploration film that captures both constant motion and quieter moments of city life.',
  },
  {
    id: 'festival-doc',
    title: 'Festival Documentary',
    role: 'Cinematographer',
    year: '2024',
    location: 'Various Festivals',
    description:
      'Behind-the-scenes documentation of music festivals, capturing both performance and the community that surrounds it.',
    extendedDescription:
      'This project required navigating the unique challenges of festival environments, from rapidly changing lighting conditions to the need for mobility and quick setup. We developed a workflow that could adapt to various stages and performance types, using a combination of handheld and stabilized shots to match the energy of each performance. The approach emphasized capturing both the on-stage action and the off-stage community, creating a comprehensive portrait of the festival experience. We worked closely with festival organizers to understand schedules and access, allowing us to be in the right place at the right time while also finding moments of spontaneity. The challenge was maintaining visual quality in often challenging lighting conditions while working with minimal control, which we achieved through careful camera settings and responsive shooting. We also focused on capturing the quieter moments between performances, the community aspects that make festivals unique. The final documentary successfully captures both the energy of performance and the human connections that festivals facilitate.',
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    tags: ['Music', 'Documentary', 'Event'],
    equipment: ['Sony FX6', 'Gimbal', 'Portable Audio'],
    approach:
      'Adaptive workflow for various stages and performances, capturing both on-stage action and off-stage community.',
    challenges:
      'Maintaining visual quality in challenging lighting with minimal control, balancing planned coverage with spontaneous moments.',
    outcome:
      'Created a comprehensive festival documentary that captures both performance energy and the human connections festivals facilitate.',
  },
  {
    id: 'product-vignette',
    title: 'Product Vignette',
    role: 'Director of Photography',
    year: '2024',
    location: 'Studio',
    description:
      'Minimalist product film focusing on texture and form, utilizing controlled lighting and precise composition.',
    extendedDescription:
      'This project required a completely different approach from location-based work, focusing on precision and control in a studio environment. We developed a lighting setup that could highlight the unique textures and forms of each product while maintaining a consistent visual language. The approach emphasized simplicity and elegance, using minimal elements to create maximum impact. We worked closely with the product designer to understand the key features and materials, allowing us to tailor our lighting and composition to each item. The challenge was creating visual interest in what are essentially static objects, which we solved through careful attention to texture, shadow, and the subtle play of light across surfaces. We used a combination of practical and LED lighting to create depth and dimension, while maintaining a clean, minimalist aesthetic. The final piece successfully showcases each product while maintaining a cohesive visual language that supports the brand identity.',
    imageUrl:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    tags: ['Product', 'Studio', 'Minimalist'],
    equipment: ['Arri Alexa', 'Controlled Lighting', 'Precision Setup'],
    approach:
      'Studio-based precision work, controlled lighting highlighting textures and forms, minimalist aesthetic with maximum impact.',
    challenges:
      'Creating visual interest in static objects, maintaining consistent visual language across varied product types.',
    outcome:
      'Delivered a minimalist product film that showcases each item while maintaining cohesive brand-appropriate visual language.',
  },
]
