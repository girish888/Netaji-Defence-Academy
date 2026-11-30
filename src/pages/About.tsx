import { Compass, ShieldCheck, Target, Users } from 'lucide-react';

const missionPoints = [
  [
    'Quality Education',
    'Provide effective classroom coaching and academic guidance for Defence and Government job examinations.',
  ],
  [
    'Physical Fitness',
    'Develop strength, stamina, endurance, and physical fitness through systematic training.',
  ],
  [
    'Discipline & Character',
    'Instil discipline, honesty, dedication, responsibility, and leadership qualities in every student.',
  ],
  [
    'Career Guidance',
    'Guide and prepare students for the Indian Army, Navy, Air Force, NDA, Coast Guard, Paramilitary Forces, Telangana Police, and other Central and State Government jobs.',
  ],
  [
    'Personality Development',
    'Build self-confidence, communication skills, positive thinking, and decision-making abilities.',
  ],
  [
    'Equal Opportunities',
    'Encourage and support deserving young men and women to pursue their dreams and build successful careers.',
  ],
  [
    'Student Success',
    'Provide continuous motivation, mock tests, performance evaluation, and individual attention to help every student reach their full potential.',
  ],
];

const approachPoints = [
  [
    'Comprehensive Training',
    'We provide a combination of classroom coaching and physical training to prepare students for various Defence and Government recruitment examinations.',
  ],
  [
    'Scientific Physical Training',
    'Our physical training programmes focus on running, stamina, endurance, strength, flexibility, and overall fitness to help students meet recruitment physical standards.',
  ],
  [
    'Quality Classroom Coaching',
    'We focus on subject knowledge, examination preparation, regular practice, mock tests, and performance assessments to improve students’ academic abilities.',
  ],
  [
    'Individual Attention',
    'We understand that every student learns at a different pace. We provide personal guidance, identify areas for improvement, and encourage students to achieve their individual goals.',
  ],
  [
    'Discipline & Personality Development',
    'We develop discipline, leadership, confidence, communication skills, positive thinking, and responsibility through structured training and daily activities.',
  ],
  [
    'Continuous Motivation & Guidance',
    'Our faculty and trainers guide students throughout their preparation journey, helping them overcome challenges and stay focused on their goals.',
  ],
  [
    'Career-Oriented Preparation',
    'We prepare aspirants for opportunities in the Indian Army, Indian Navy, Indian Air Force, NDA, Coast Guard, Paramilitary Forces, Telangana Police, and other Central and State Government services.',
  ],
  [
    'Student-Centred Environment',
    'We aim to create a supportive and motivating learning environment where students can improve their abilities, build confidence, and work towards a successful future.',
  ],
];

const careerPaths = [
  'Indian Army',
  'Indian Navy',
  'Indian Air Force',
  'National Defence Academy (NDA)',
  'Indian Coast Guard',
  'Paramilitary Forces (BSF, CRPF, CISF, ITBP and SSB)',
  'Telangana Police',
  'Railway Recruitment Board (RRB)',
  'Other Central and State Government Jobs',
];

function PointGrid({ points }: { points: string[][] }) {
  return (
    <div className="about-points-grid">
      {points.map(([title, text], index) => (
        <article key={title}>
          <span className="about-point-number">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="section container about-page">
      <div className="about-grid">
        <div>
          <p className="eyebrow">YOUR DREAM • OUR MISSION • ONE NATION</p>
          <h2>
            Preparation begins
            <br />
            with a sense of purpose.
          </h2>
          <p className="large-copy">
            Netaji Defence Academy is an institution dedicated to guiding, training, and
            empowering young aspirants who dream of serving the nation through Defence and
            Government services.
          </p>
          <p>
            With a strong commitment to education, physical fitness, discipline, and
            personality development, our academy aims to prepare students to face
            competitive examinations and recruitment challenges with confidence.
          </p>
        </div>
        <figure className="about-image">
          <img
            src="/images/optimized/NDA-2.jpeg"
            alt="Students preparing for a career in the Defence services"
            width="1280"
            height="960"
          />
          <figcaption>
            Building confident individuals and future defenders of the nation.
          </figcaption>
        </figure>
      </div>

      <div className="achievement-stats about-achievement-summary">
        <article>
          <Users size={34} strokeWidth={1.4} />
          <strong>100+</strong>
          <h3>Successful students</h3>
          <p>Students have completed their preparation journey at our academy.</p>
        </article>
        <article>
          <ShieldCheck size={34} strokeWidth={1.4} />
          <strong>5+</strong>
          <h3>Service pathways</h3>
          <p>
            Our students are progressing towards leading Defence, police, and public
            service careers.
          </p>
        </article>
      </div>

      <div className="about-content-section">
        <p className="eyebrow">OUR VISION</p>
        <h2>Developing the next generation of national servants.</h2>
        <p>
          At Netaji Defence Academy, our vision is to become a leading institution in
          Defence and Government job training by shaping the next generation of
          disciplined, confident, courageous, and responsible citizens.
        </p>
        <p>
          We aim to inspire and prepare young individuals to achieve their dreams of
          joining the Indian Armed Forces, National Defence Academy (NDA), Indian Navy,
          Indian Air Force, Indian Army, Coast Guard, Paramilitary Forces, Telangana
          Police, and other Central and State Government services.
        </p>
        <p>
          Our vision goes beyond providing education and physical training. We strive to
          build strong character, leadership qualities, self-confidence, patriotism,
          discipline, and a spirit of service to the nation.
        </p>
        <p>
          We believe that every student has the potential to achieve greatness. With the
          right guidance, quality education, systematic physical training, dedicated
          faculty, and continuous motivation, we aim to transform ordinary students into
          extraordinary achievers.
        </p>
        <p>
          Our ultimate vision is to create a generation of brave, disciplined, and capable
          young Indians who proudly serve the nation and make their families and country
          proud.
        </p>
      </div>

      <div className="about-content-section">
        <p className="eyebrow">OUR MISSION</p>
        <h2>Preparing students for a life of service.</h2>
        <p>
          At Netaji Defence Academy, our mission is to empower young individuals with the
          knowledge, skills, physical fitness, discipline, and confidence required to
          achieve their dreams of serving the nation.
        </p>
        <p>
          We are committed to providing quality education, systematic physical training,
          expert guidance, and continuous motivation to prepare students for various
          Defence and Government recruitment examinations.
        </p>
        <PointGrid points={missionPoints} />
        <p className="about-callout">
          At Netaji Defence Academy, we don’t just prepare students for examinations; we
          prepare them for a life of discipline, dedication, leadership, and national
          service.
        </p>
      </div>

      <div className="about-content-section">
        <p className="eyebrow">OUR APPROACH</p>
        <h2>Train with discipline. Achieve with confidence.</h2>
        <p>
          At Netaji Defence Academy, we follow a systematic, student-focused, and
          result-oriented approach to prepare young aspirants for Defence and Government
          careers. We develop students physically, mentally, academically, and personally
          through proper guidance, professional training, discipline, and continuous
          motivation.
        </p>
        <PointGrid points={approachPoints} />
        <p className="about-callout">
          At Netaji Defence Academy, our approach is simple: Train with discipline, learn
          with dedication, stay motivated, and achieve with confidence.
        </p>
      </div>

      <div className="three-grid values-cards">
        {[
          {
            icon: Target,
            title: 'Mission',
            text: 'Empower aspirants with the education, fitness, discipline, and confidence needed to serve the nation.',
          },
          {
            icon: Compass,
            title: 'Vision',
            text: 'Shape brave, disciplined, capable, and responsible young Indians ready for national service.',
          },
          {
            icon: ShieldCheck,
            title: 'Our approach',
            text: 'Combine academic preparation, scientific physical training, individual guidance, and continuous motivation.',
          },
        ].map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon size={30} strokeWidth={1.4} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="information-panel about-academy-section">
        <p className="eyebrow">ABOUT NETAJI DEFENCE ACADEMY</p>
        <h2>Guidance, training, and motivation for every aspirant.</h2>
        <p>
          Netaji Defence Academy is an institution dedicated to guiding, training, and
          empowering young aspirants who dream of serving the nation through Defence and
          Government services. We believe that joining the Defence Forces is not just a
          career choice; it is a commitment to honour, courage, discipline, and national
          service.
        </p>
        <p>Our training programmes are designed to prepare aspirants for:</p>
        <ul className="career-paths">
          {careerPaths.map((path) => (
            <li key={path}>{path}</li>
          ))}
        </ul>
        <p>
          At Netaji Defence Academy, we focus on providing a balanced combination of
          classroom coaching, systematic physical training, expert guidance, regular
          practice, and motivational support. We aim to create an environment where
          students can discover their potential, overcome their limitations, develop
          self-confidence, and work towards their career goals.
        </p>
        <p>
          Our academy stands for dedication, discipline, hard work, and patriotism. We
          strive to guide every student with the right knowledge, training, and motivation
          throughout their journey.
        </p>
        <p className="about-callout">
          At Netaji Defence Academy, we don’t just train aspirants; we aim to build
          confident individuals, responsible citizens, and future defenders of our nation.
        </p>
      </div>
    </section>
  );
}
