import {
  AttendanceMock,
  BrowserFrame,
  BulkUploadMock,
  CourseContentMock,
  FeesMock,
  GuardianMock,
  PhoneFrame,
} from "./Mocks";
import { Scaled } from "./Scaled";

/** Shared LMS copy, used by the homepage and the Chembridge case study. */
export const BEFORE_AFTER = [
  ["Class links forwarded to friends", "Each join link works on one device, and attendance comes straight from Zoom."],
  ["Fees chased one message at a time", "Monthly fee schedules, online payments, bank receipts approved in one click, overdue reminders."],
  ["Parents calling to ask how it's going", "A parent portal with attendance and fees for every child, plus a direct feedback line."],
  ["Notes scattered across chats and drives", "Every recording, note, book and past paper in chapter folders, searchable, in one place."],
];

export type Feature = [title: string, text: string];

export const TABS: { label: string; intro: string; features: Feature[]; visual: React.ReactNode }[] = [
  {
    label: "Teachers",
    intro: "Teachers teach. The LMS handles the admin around every class.",
    features: [
      ["Classes created in Zoom for you", "Schedule a class in the LMS and the Zoom meeting is made automatically. No links to copy and paste."],
      ["Automatic attendance", "When class ends, attendance is pulled from Zoom: present, late and absent, with join and leave times."],
      ["Group classes", "Teach several batches or levels in one live class, with attendance kept per course."],
      ["Their own courses", "Recordings, notes, books, past papers and tests, organised in chapter folders."],
      ["Marking", "Grade assignments and send back checked copies to each student."],
      ["Doubts", "Answer students' questions on the course, in one place."],
    ],
    visual: (
      <BrowserFrame>
        <Scaled width={760} height={490} label="Attendance synced from Zoom after a live class (sample data)">
          <AttendanceMock />
        </Scaled>
      </BrowserFrame>
    ),
  },
  {
    label: "Teacher's assistants",
    intro: "TAs take work off the teacher's plate, with access only to what they need.",
    features: [
      ["Write tests", "Create MCQ tests, quizzes and assignments for the courses they're assigned to."],
      ["Tests from Word", "Write questions in a Word template and upload a whole test at once."],
      ["Upload content", "Add recordings, notes and past papers to the right chapter folder."],
      ["Help with marking", "Check submissions and return marked copies."],
      ["No access to fees", "TAs never see payments, fee records or other teachers' courses."],
    ],
    visual: (
      <BrowserFrame>
        <Scaled width={760} height={560} label="Uploading an MCQ test from a Word document (sample data)">
          <BulkUploadMock />
        </Scaled>
      </BrowserFrame>
    ),
  },
  {
    label: "Students",
    intro: "Everything for their course in one place, on a laptop or a phone.",
    features: [
      ["One-tap live classes", "A banner appears the moment class starts. Tap once to join."],
      ["Recordings", "Organised by chapter, with resume where you left off."],
      ["Notes and books", "Read in the browser, no downloads to lose."],
      ["Past papers", "Topical and yearly papers, filtered by chapter and year."],
      ["Tests and assignments", "MCQs marked instantly; assignments returned with checked copies."],
      ["Fees and notifications", "See what's paid and due, pay online, and get alerts for new content."],
    ],
    visual: (
      <BrowserFrame>
        <Scaled width={1180} height={760} label="Course recordings page, organised into chapter folders (sample data)">
          <CourseContentMock />
        </Scaled>
      </BrowserFrame>
    ),
  },
  {
    label: "Parents",
    intro: "Parents see what they need without calling the academy.",
    features: [
      ["Their own login", "Parents are linked to each of their children."],
      ["Attendance", "Per course and per class, updated as soon as class ends."],
      ["Fees", "Which months are paid, pending or due."],
      ["Feedback", "A direct line to the academy, logged for staff."],
    ],
    visual: (
      <div className="mx-auto max-w-[20rem]">
        <PhoneFrame>
          <Scaled width={380} height={780} label="Parent portal on a phone showing attendance and fees (sample data)">
            <GuardianMock />
          </Scaled>
        </PhoneFrame>
      </div>
    ),
  },
  {
    label: "Owner and front desk",
    intro: "The business side of the academy, without a spreadsheet.",
    features: [
      ["Online payments", "Card payments through a local gateway (Chembridge uses PayFast), or bank transfer with a receipt to approve."],
      ["Fee rules", "Monthly fees, free months, waivers, sponsored students and coupon codes."],
      ["Enrolment", "Sign-ups, enrolments and follow-up for students who never finished signing up."],
      ["Dashboard", "Students, courses, upcoming classes and fees collected at a glance."],
      ["Staff and roles", "Add teachers, TAs and assistants, and decide what each can see."],
      ["Reports", "Student lists to Excel, student profiles to PDF, and usage analytics."],
    ],
    visual: (
      <BrowserFrame>
        <Scaled width={1180} height={760} label="Orders page with PayFast and bank transfer payments to review (sample data)">
          <FeesMock />
        </Scaled>
      </BrowserFrame>
    ),
  },
];


/** How an academy goes from first call to live. */
export const SETUP_STEPS: [title: string, text: string][] = [
  ["Demo call", "20 minutes on Zoom. We show you the LMS working and learn how your academy runs: subjects, batches, fees and staff."],
  ["Your setup", "Your name, logo and colours on your own domain. We connect your payment method and Zoom, and adjust it to your fee rules."],
  ["Move in", "We add your courses, teachers and students, and train your staff in a short session."],
  ["Launch and support", "Your students log in. We host it, back it up, keep it updated and help on WhatsApp whenever you need us."],
];

export const PRICING = {
  setup: {
    price: "$1,000",
    label: "One-time setup",
    includes: [
      "The full LMS, branded as your academy",
      "Your own domain, for example lms.youracademy.com",
      "Zoom classes and automatic attendance connected",
      "Online fee payments through a gateway that works in your country",
      "Your courses, teachers and students moved in",
      "Staff training session",
    ],
  },
  monthly: {
    price: "from $99",
    label: "Per month, hosting and support",
    includes: [
      "Hosting on its own server and database",
      "Daily backups and security updates",
      "New features as the platform improves",
      "Support on WhatsApp and email",
      "Small changes and fixes included",
    ],
  },
  note: "No per-student fees, however many students you have. Large new features are quoted before any work starts.",
};

/** Why an academy's own LMS beats a shared course platform. */
export const YOURS: [title: string, text: string][] = [
  ["Your name on it", "Students and parents see your academy's brand on your own domain, not ours and not a marketplace."],
  ["No per-student fees", "One flat monthly price. Grow from 50 students to 2,000 and the price stays the same."],
  ["Your data, kept separate", "Your LMS has its own database. Your students' details are never shared with anyone."],
  ["Changed for you", "Need a new fee rule or report? Tell us on WhatsApp. You aren't stuck waiting on a big platform's roadmap."],
];

export const LMS_FAQ: { question: string; answer: string }[] = [
  {
    question: "Is this a real LMS that's already in use?",
    answer:
      "Yes. It's the platform Chembridge, Sir Faizan Saleem's O Level, IGCSE and A Level chemistry academy, runs on every day at lms.chembridge.org. Yours is set up from the same platform.",
  },
  {
    question: "Will it have our name, or yours?",
    answer:
      "Yours. Your logo, your colours and your own domain. Students and parents see your academy, not AJ Toolbox.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Usually two to four weeks from the demo to your students logging in, depending on how much content you are moving in and any changes you need.",
  },
  {
    question: "Can students pay fees online in the UAE, Qatar, Oman or Kuwait?",
    answer:
      "Yes. We connect a payment gateway that works in your country, such as Stripe, Tap or Telr, and you can keep bank transfers with receipt upload alongside it.",
  },
  {
    question: "Do we have to use Zoom?",
    answer:
      "No. Zoom is connected for automatic meetings and attendance, but if you teach in person or use another tool, we set it up around that.",
  },
  {
    question: "What if we need something it doesn't do yet?",
    answer:
      "Tell us on the demo. Small changes are part of setup and the monthly plan. Larger new features get a fixed quote before any work starts.",
  },
  {
    question: "What does it cost?",
    answer:
      "$1,000 one time for setup, then from $99 a month for hosting, backups, updates and support. There are no per-student fees.",
  },
  {
    question: "Who owns our data?",
    answer: "You do. Your LMS runs on its own hosting and database, and your students' information is never shared with anyone.",
  },
];
