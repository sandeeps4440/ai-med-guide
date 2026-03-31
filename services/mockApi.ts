import {
  UserRole,
  User,
  Patient,
  Doctor,
  Shop,
  Admin,
  ContactMessage,
  Medicine,
  Appointment,
  Order,
  Address,
  Slot,
  HistoryItem,
} from "../types";

export type Credentials = {
  identifier: string; // email, phone, or username for admin
  password?: string;
};

// --- In-memory database with localStorage persistence ---

const DB_KEY = "ai-medical-assistant-db";

const defaultDoctors: Doctor[] = [
  {
    id: "doc-seed-1",
    role: UserRole.DOCTOR,
    name: "Dr. Arjun R Gowda",
    email: "dr.arjun.kolar@example.com",
    phone: "9876543210",
    location: "Kolar",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 10,
    license: "ARJU2012",
    image: "https://wallpapercave.com/wp/wp2968524.jpg",
  },
  {
    id: "doc-seed-2",
    role: UserRole.DOCTOR,
    name: "Dr. Sneha N Raj",
    email: "dr.sneha.malur@example.com",
    phone: "9876543211",
    location: "Malur",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 7,
    license: "SNEH2014",
    image: "https://picsum.photos/seed/sneha/200",
  },
  {
    id: "doc-seed-3",
    role: UserRole.DOCTOR,
    name: "Dr. Manoj B Patil",
    email: "dr.manoj.bangarpet@example.com",
    phone: "9876543212",
    location: "Bangarpet",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 12,
    license: "MANO2010",
    image: "https://picsum.photos/seed/manoj/200",
  },
  {
    id: "doc-seed-4",
    role: UserRole.DOCTOR,
    name: "Dr. Kavya R Shankar",
    email: "dr.kavya.srinivaspura@example.com",
    phone: "9876543213",
    location: "Srinivaspura",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 8,
    license: "KAVY2015",
    image: "https://picsum.photos/seed/kavya/200",
  },
  {
    id: "doc-seed-5",
    role: UserRole.DOCTOR,
    name: "Dr. Rakesh M Kumar",
    email: "dr.rakesh.kolar@example.com",
    phone: "9876543214",
    location: "Kolar",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 9,
    license: "RAKE2013",
    image: "https://picsum.photos/seed/rakesh/200",
  },
  {
    id: "doc-seed-6",
    role: UserRole.DOCTOR,
    name: "Dr. Priya S Nair",
    email: "dr.priya.kgf@example.com",
    phone: "9876543215",
    location: "KGF",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 6,
    license: "PRIY2017",
    image: "https://picsum.photos/seed/priya/200",
  },
  {
    id: "doc-seed-7",
    role: UserRole.DOCTOR,
    name: "Dr. Raghavendra P Hegde",
    email: "dr.raghavendra.mulbagilu@example.com",
    phone: "9876543216",
    location: "Mulbagilu",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "RAGH2009",
    image: "https://picsum.photos/seed/raghavendra/200",
  },
  {
    id: "doc-seed-8",
    role: UserRole.DOCTOR,
    name: "Dr. Harini V Reddy",
    email: "dr.harini.kolar@example.com",
    phone: "9876543217",
    location: "Kolar",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 9,
    license: "HARI2013",
    image: "https://picsum.photos/seed/harini/200",
  },
  {
    id: "doc-seed-9",
    role: UserRole.DOCTOR,
    name: "Dr. Naveen S R",
    email: "dr.naveen.malur@example.com",
    phone: "9876543218",
    location: "Malur",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "NAVE2012",
    image: "https://picsum.photos/seed/naveen/200",
  },
  {
    id: "doc-seed-10",
    role: UserRole.DOCTOR,
    name: "Dr. Divya K Shetty",
    email: "dr.divya.bangarpet@example.com",
    phone: "9876543219",
    location: "Bangarpet",
    qualification: "MBBS, MD (Radiology)",
    specialization: "Radiologist",
    experience: 8,
    license: "DIVY2015",
    image: "https://picsum.photos/seed/divya/200",
  },
  {
    id: "doc-seed-11",
    role: UserRole.DOCTOR,
    name: "Dr. Shashank R Naik",
    email: "dr.shashank.kolar@example.com",
    phone: "9876543220",
    location: "Kolar",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 11,
    license: "SHAS2011",
    image: "https://picsum.photos/seed/shashank/200",
  },
  {
    id: "doc-seed-12",
    role: UserRole.DOCTOR,
    name: "Dr. Meghana S H",
    email: "dr.meghana.srinivaspura@example.com",
    phone: "9876543221",
    location: "Srinivaspura",
    qualification: "MBBS, MD (Neurology)",
    specialization: "Neurologist",
    experience: 10,
    license: "MEGH2012",
    image: "https://picsum.photos/seed/meghana/200",
  },
  {
    id: "doc-seed-13",
    role: UserRole.DOCTOR,
    name: "Dr. Vijay R Keshav",
    email: "dr.vijay.kgf@example.com",
    phone: "9876543222",
    location: "KGF",
    qualification: "MBBS, MD (Anesthesiology)",
    specialization: "Anesthesiologist",
    experience: 13,
    license: "VIJA2010",
    image: "https://picsum.photos/seed/vijay/200",
  },
  {
    id: "doc-seed-14",
    role: UserRole.DOCTOR,
    name: "Dr. Lavanya P N",
    email: "dr.lavanya.malur@example.com",
    phone: "9876543223",
    location: "Malur",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 9,
    license: "LAVA2014",
    image: "https://picsum.photos/seed/lavanya/200",
  },
  {
    id: "doc-seed-15",
    role: UserRole.DOCTOR,
    name: "Dr. Sandeep M Reddy",
    email: "dr.sandeep.kolar@example.com",
    phone: "9876543224",
    location: "Kolar",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 11,
    license: "SAND2011",
    image: "https://picsum.photos/seed/sandeep/200",
  },
  {
    id: "doc-seed-16",
    role: UserRole.DOCTOR,
    name: "Dr. Nisha V Kumar",
    email: "dr.nisha.bangarpet@example.com",
    phone: "9876543225",
    location: "Bangarpet",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 6,
    license: "NISH2017",
    image: "https://picsum.photos/seed/nisha/200",
  },
  {
    id: "doc-seed-17",
    role: UserRole.DOCTOR,
    name: "Dr. Goutham S R",
    email: "dr.goutham.mulbagilu@example.com",
    phone: "9876543226",
    location: "Mulbagilu",
    qualification: "MBBS, MS (Urology)",
    specialization: "Urologist",
    experience: 10,
    license: "GOUT2012",
    image: "https://picsum.photos/seed/goutham/200",
  },
  {
    id: "doc-seed-18",
    role: UserRole.DOCTOR,
    name: "Dr. Aishwarya R Naidu",
    email: "dr.aishwarya.srinivaspura@example.com",
    phone: "9876543227",
    location: "Srinivaspura",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 8,
    license: "AISH2015",
    image: "https://picsum.photos/seed/aishwarya/200",
  },
  {
    id: "doc-seed-19",
    role: UserRole.DOCTOR,
    name: "Dr. Kiran N Murthy",
    email: "dr.kiran.kgf@example.com",
    phone: "9876543228",
    location: "KGF",
    qualification: "MBBS, MS (Cardiothoracic Surgery)",
    specialization: "Cardiothoracic Surgeon",
    experience: 12,
    license: "KIRA2010",
    image: "https://picsum.photos/seed/kiran/200",
  },
  {
    id: "doc-seed-20",
    role: UserRole.DOCTOR,
    name: "Dr. Ramya G Rao",
    email: "dr.ramya.malur@example.com",
    phone: "9876543229",
    location: "Malur",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 7,
    license: "RAMY2016",
    image: "https://picsum.photos/seed/ramya/200",
  },
  {
    id: "doc-seed-21",
    role: UserRole.DOCTOR,
    name: "Dr. Vikram J Shetty",
    email: "dr.vikram.bangalore@example.com",
    phone: "9876543221",
    location: "Bangalore",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 11,
    license: "VIKJ2011",
    image: "https://picsum.photos/seed/vikram21/200",
  },
  {
    id: "doc-seed-22",
    role: UserRole.DOCTOR,
    name: "Dr. Vikram J Shetty",
    email: "dr.vikram.bangalore@example.com",
    phone: "9876543221",
    location: "Bangalore",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 11,
    license: "VIKJ2011",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.PBPYVES_vO2MW-UMqpAXQgHaHa?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-23",
    role: UserRole.DOCTOR,
    name: "Dr. Meera P Deshpande",
    email: "dr.meera.mysore@example.com",
    phone: "9876543222",
    location: "Mysore",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 9,
    license: "MEEP2013",
    image:
      "https://tse2.mm.bing.net/th/id/OIP._RGTdJEPhY0kzikdxlvnzAHaLH?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-24",
    role: UserRole.DOCTOR,
    name: "Dr. Rajesh B Kamath",
    email: "dr.rajesh.hubli@example.com",
    phone: "9876543223",
    location: "Hubli",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 14,
    license: "RAJB2008",
    image: "https://cdn9.dissolve.com/p/D430_49_353/D430_49_353_1200.jpg",
  },
  {
    id: "doc-seed-25",
    role: UserRole.DOCTOR,
    name: "Dr. Sunita K Nair",
    email: "dr.sunita.mangalore@example.com",
    phone: "9876543224",
    location: "Mangalore",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 7,
    license: "SUNK2015",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.ApNV7pYiTVs7hNWiA-iSygAAAA?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-26",
    role: UserRole.DOCTOR,
    name: "Dr. Prakash M Hegde",
    email: "dr.prakash.belgaum@example.com",
    phone: "9876543225",
    location: "Belgaum",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 16,
    license: "PRAK2006",
    image:
      "https://th.bing.com/th/id/OIP.WPV3YBcq5q6gv3MCH4AKOgHaFW?w=276&h=199&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-27",
    role: UserRole.DOCTOR,
    name: "Dr. Sanjay V Bhat",
    email: "dr.sanjay.dharwad@example.com",
    phone: "9876543227",
    location: "Dharwad",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 12,
    license: "SANV2010",
    image:
      "https://images.pexels.com/photos/433635/pexels-photo-433635.jpeg?cs=srgb&dl=man-person-portrait-433635.jpg&fm=jpg",
  },
  {
    id: "doc-seed-28",
    role: UserRole.DOCTOR,
    name: "Dr. Kavita S Iyer",
    email: "dr.kavita.bellary@example.com",
    phone: "9876543228",
    location: "Bellary",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "KAVS2012",
    image:
      "https://th.bing.com/th/id/OIP.FOFnREhlalhCnyvXmh2HLwHaLG?o=7&cb=ucfimgc2rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-29",
    role: UserRole.DOCTOR,
    name: "Dr. Manoj T Prabhu",
    email: "dr.manoj.shimoga@example.com",
    phone: "9876543229",
    location: "Shimoga",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 13,
    license: "MANT2009",
    image:
      "https://thumbs.dreamstime.com/b/indian-doctor-mature-male-medical-standing-isolated-white-background-handsome-model-portrait-31871541.jpg",
  },
  {
    id: "doc-seed-30",
    role: UserRole.DOCTOR,
    name: "Dr. Divya N Pai",
    email: "dr.divya.udupi@example.com",
    phone: "9876543230",
    location: "Udupi",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 6,
    license: "DIVN2016",
    image:
      "https://img.freepik.com/premium-photo/indian-young-female-doctor-isolated-green_856987-1115.jpg",
  },
  // Kolar City Doctors (15 doctors)
  {
    id: "doc-seed-31",
    role: UserRole.DOCTOR,
    name: "Dr. Srinivas A Gowda",
    email: "dr.srinivas.kolar@example.com",
    phone: "9876543231",
    location: "Kolar",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 12,
    license: "SRIA2010",
    image:
      "https://th.bing.com/th/id/OIP.wP8kwgYH1SLBdp61UAYlLQHaL4?w=115&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-32",
    role: UserRole.DOCTOR,
    name: "Dr. Lakshmi K Reddy",
    email: "dr.lakshmi.kolar@example.com",
    phone: "9876543232",
    location: "Kolar",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 8,
    license: "LAKK2014",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.6anMMPA2LC0jQFc475XrUwHaLH?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-33",
    role: UserRole.DOCTOR,
    name: "Dr. Mohan R Kumar",
    email: "dr.mohan.kolar@example.com",
    phone: "9876543233",
    location: "Kolar",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 15,
    license: "MOHR2007",
    image:
      "https://th.bing.com/th/id/OIP.sb-hn2rxAAJ0RXiMHNy3HQHaLC?o=7&cb=ucfimgc2rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "doc-seed-34",
    role: UserRole.DOCTOR,
    name: "Dr. Geetha S Prasad",
    email: "dr.geetha.kolar@example.com",
    phone: "9876543234",
    location: "Kolar",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 9,
    license: "GEES2013",
    image:
      "https://th.bing.com/th/id/OIP.ynLvvq5xBKo9VlrJoNZWvgHaHa?w=164&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-35",
    role: UserRole.DOCTOR,
    name: "Dr. Ravi T Naik",
    email: "dr.ravi.kolar@example.com",
    phone: "9876543235",
    location: "Kolar",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 11,
    license: "RAVT2011",
    image:
      "https://th.bing.com/th/id/OIP.foaPdPkfB8IX_g3k8V5kxgHaHa?w=165&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-36",
    role: UserRole.DOCTOR,
    name: "Dr. Shweta M Shetty",
    email: "dr.shweta.kolar@example.com",
    phone: "9876543236",
    location: "Kolar",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 7,
    license: "SHWM2015",
    image:
      "https://th.bing.com/th/id/OIP.DYRPDo2Xx5xll55oUHAb2AHaHa?w=150&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-37",
    role: UserRole.DOCTOR,
    name: "Dr. Prakash N Hebbar",
    email: "dr.prakash.kolar@example.com",
    phone: "9876543237",
    location: "Kolar",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 13,
    license: "PRAN2009",
    image:
      "https://th.bing.com/th/id/OIP.SuSdEEbK2dYTrjZjvZ2LrwHaEJ?w=322&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-38",
    role: UserRole.DOCTOR,
    name: "Dr. Anjali P Rao",
    email: "dr.anjali.kolar@example.com",
    phone: "9876543238",
    location: "Kolar",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "ANJP2012",
    image:
      "https://th.bing.com/th/id/OIP.RP8087PnmJ-MHCXacWyhWwHaFH?w=175&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-39",
    role: UserRole.DOCTOR,
    name: "Dr. Suresh K Bhat",
    email: "dr.suresh.kolar@example.com",
    phone: "9876543239",
    location: "Kolar",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "SURK2008",
    image:
      "https://th.bing.com/th/id/OIP.914llddlubimaCtn4iQZ_QHaLH?w=127&h=190&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-40",
    role: UserRole.DOCTOR,
    name: "Dr. Nandini R Kamath",
    email: "dr.nandini.kolar@example.com",
    phone: "9876543240",
    location: "Kolar",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 6,
    license: "NANR2016",
    image:
      "https://th.bing.com/th/id/OIP.rRTxMsq6xLe7fbtJigivvAHaLH?w=115&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-41",
    role: UserRole.DOCTOR,
    name: "Dr. Vinod S Gowda",
    email: "dr.vinod.kolar@example.com",
    phone: "9876543241",
    location: "Kolar",
    qualification: "MBBS, MD (Neurology)",
    specialization: "Neurologist",
    experience: 12,
    license: "VINS2010",
    image:
      "https://th.bing.com/th/id/OIP.VeItrE6cVq4HfhlLLG4n5QHaE7?w=263&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-42",
    role: UserRole.DOCTOR,
    name: "Dr. Priyanka M Reddy",
    email: "dr.priyanka.kolar@example.com",
    phone: "9876543242",
    location: "Kolar",
    qualification: "MBBS, MD (Anesthesiology)",
    specialization: "Anesthesiologist",
    experience: 8,
    license: "PRIM2014",
    image:
      "https://th.bing.com/th/id/OIP.3QD3-M2ucnzyG6Ox3idxbwHaE8?w=234&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-43",
    role: UserRole.DOCTOR,
    name: "Dr. Mahesh T Kumar",
    email: "dr.mahesh.kolar@example.com",
    phone: "9876543243",
    location: "Kolar",
    qualification: "MBBS, MS (Urology)",
    specialization: "Urologist",
    experience: 11,
    license: "MAHT2011",
    image:
      "https://th.bing.com/th/id/OIP.wSLm1X1AimVA1Oc22dRsvwAAAA?w=117&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-44",
    role: UserRole.DOCTOR,
    name: "Dr. Swathi N Shetty",
    email: "dr.swathi.kolar@example.com",
    phone: "9876543244",
    location: "Kolar",
    qualification: "MBBS, MD (Radiology)",
    specialization: "Radiologist",
    experience: 9,
    license: "SWAN2013",
    image:
      "https://th.bing.com/th/id/OIP.CfznFLbVLjREDiXHIZMNEgHaEK?w=236&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-45",
    role: UserRole.DOCTOR,
    name: "Dr. Karthik P Joshi",
    email: "dr.karthik.kolar@example.com",
    phone: "9876543245",
    location: "Kolar",
    qualification: "MBBS, MS (Cardiothoracic Surgery)",
    specialization: "Cardiothoracic Surgeon",
    experience: 16,
    license: "KARP2006",
    image:
      "https://th.bing.com/th/id/OIP.-MtgE35fBe_n76QE09ZvWAHaLJ?w=118&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  // KGF (Kolar Gold Fields) Doctors (12 doctors)
  {
    id: "doc-seed-46",
    role: UserRole.DOCTOR,
    name: "Dr. Rajendra A Gowda",
    email: "dr.rajendra.kgf@example.com",
    phone: "9876543246",
    location: "KGF",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 13,
    license: "RAJA2009",
    image:
      "https://th.bing.com/th/id/OIP.65L2Dm4q8XKh3pnefSiRegAAAA?w=178&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-47",
    role: UserRole.DOCTOR,
    name: "Dr. Savitha R Reddy",
    email: "dr.savitha.kgf@example.com",
    phone: "9876543247",
    location: "KGF",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 7,
    license: "SAVR2015",
    image:
      "https://th.bing.com/th/id/OIP.SIDaygSgVSsT8e331JVh4AAAAA?w=206&h=176&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-48",
    role: UserRole.DOCTOR,
    name: "Dr. Anand K Kumar",
    email: "dr.anand.kgf@example.com",
    phone: "9876543248",
    location: "KGF",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 15,
    license: "ANAK2007",
    image:
      "https://th.bing.com/th/id/OIP.wufcJFRo1xQGf23jN4r6kQHaJW?w=127&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-49",
    role: UserRole.DOCTOR,
    name: "Dr. Deepa M Prasad",
    email: "dr.deepa.kgf@example.com",
    phone: "9876543249",
    location: "KGF",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 8,
    license: "DEEP2014",
    image:
      "https://th.bing.com/th/id/OIP.BVLxB8CbqkSbBBckNrY6_QHaHa?w=211&h=211&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-50",
    role: UserRole.DOCTOR,
    name: "Dr. Gopal T Naik",
    email: "dr.gopal.kgf@example.com",
    phone: "9876543250",
    location: "KGF",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 12,
    license: "GOPT2010",
    image:
      "https://th.bing.com/th/id/OIP.M55bcwqynSGBAEgHFN_3ewAAAA?w=284&h=188&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-51",
    role: UserRole.DOCTOR,
    name: "Dr. Chandana S Shetty",
    email: "dr.chandana.kgf@example.com",
    phone: "9876543251",
    location: "KGF",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 6,
    license: "CHAS2016",
    image:
      "https://th.bing.com/th/id/OIP.eAvwW9oBCTb1wUEEG4FGWwAAAA?w=284&h=188&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-52",
    role: UserRole.DOCTOR,
    name: "Dr. Satish N Hebbar",
    email: "dr.satish.kgf@example.com",
    phone: "9876543252",
    location: "KGF",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 11,
    license: "SATN2011",
    image:
      "https://th.bing.com/th/id/OIP.uRHinlMm6hFiigLF4lFqrwAAAA?w=232&h=173&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: "doc-seed-53",
    role: UserRole.DOCTOR,
    name: "Dr. Lakshmi P Rao",
    email: "dr.lakshmi.kgf@example.com",
    phone: "9876543253",
    location: "KGF",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 9,
    license: "LAKP2013",
    image: "https://picsum.photos/seed/lakshmi53/200",
  },
  {
    id: "doc-seed-54",
    role: UserRole.DOCTOR,
    name: "Dr. Ramesh K Bhat",
    email: "dr.ramesh.kgf@example.com",
    phone: "9876543254",
    location: "KGF",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "RAMK2008",
    image: "https://picsum.photos/seed/ramesh54/200",
  },
  {
    id: "doc-seed-55",
    role: UserRole.DOCTOR,
    name: "Dr. Meera T Kamath",
    email: "dr.meera.kgf@example.com",
    phone: "9876543255",
    location: "KGF",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 7,
    license: "MEET2015",
    image: "https://picsum.photos/seed/meera55/200",
  },
  {
    id: "doc-seed-56",
    role: UserRole.DOCTOR,
    name: "Dr. Suman A Gowda",
    email: "dr.suman.kgf@example.com",
    phone: "9876543256",
    location: "KGF",
    qualification: "MBBS, MD (Neurology)",
    specialization: "Neurologist",
    experience: 10,
    license: "SUMA2012",
    image: "https://picsum.photos/seed/suman56/200",
  },
  {
    id: "doc-seed-57",
    role: UserRole.DOCTOR,
    name: "Dr. Naveen R Reddy",
    email: "dr.naveen.kgf@example.com",
    phone: "9876543257",
    location: "KGF",
    qualification: "MBBS, MD (Anesthesiology)",
    specialization: "Anesthesiologist",
    experience: 8,
    license: "NAVR2014",
    image: "https://picsum.photos/seed/naveen57/200",
  },
  // Malur Doctors (10 doctors)
  {
    id: "doc-seed-58",
    role: UserRole.DOCTOR,
    name: "Dr. Vijay M Kumar",
    email: "dr.vijay.malur@example.com",
    phone: "9876543258",
    location: "Malur",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 12,
    license: "VIJM2010",
    image: "https://picsum.photos/seed/vijay58/200",
  },
  {
    id: "doc-seed-59",
    role: UserRole.DOCTOR,
    name: "Dr. Shilpa N Shetty",
    email: "dr.shilpa.malur@example.com",
    phone: "9876543259",
    location: "Malur",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 9,
    license: "SHIN2013",
    image: "https://picsum.photos/seed/shilpa59/200",
  },
  {
    id: "doc-seed-60",
    role: UserRole.DOCTOR,
    name: "Dr. Prakash T Hegde",
    email: "dr.prakash.malur@example.com",
    phone: "9876543260",
    location: "Malur",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 16,
    license: "PRAT2006",
    image: "https://picsum.photos/seed/prakash60/200",
  },
  {
    id: "doc-seed-61",
    role: UserRole.DOCTOR,
    name: "Dr. Anitha P Rao",
    email: "dr.anitha.malur@example.com",
    phone: "9876543261",
    location: "Malur",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 7,
    license: "ANIP2015",
    image: "https://picsum.photos/seed/anitha61/200",
  },
  {
    id: "doc-seed-62",
    role: UserRole.DOCTOR,
    name: "Dr. Sanjay K Bhat",
    email: "dr.sanjay.malur@example.com",
    phone: "9876543262",
    location: "Malur",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 13,
    license: "SANK2009",
    image: "https://picsum.photos/seed/sanjay62/200",
  },
  {
    id: "doc-seed-63",
    role: UserRole.DOCTOR,
    name: "Dr. Kavitha R Kamath",
    email: "dr.kavitha.malur@example.com",
    phone: "9876543263",
    location: "Malur",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 8,
    license: "KAVR2014",
    image: "https://picsum.photos/seed/kavitha63/200",
  },
  {
    id: "doc-seed-64",
    role: UserRole.DOCTOR,
    name: "Dr. Manjunath S Gowda",
    email: "dr.manjunath.malur@example.com",
    phone: "9876543264",
    location: "Malur",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 11,
    license: "MANS2011",
    image: "https://picsum.photos/seed/manjunath64/200",
  },
  {
    id: "doc-seed-65",
    role: UserRole.DOCTOR,
    name: "Dr. Divya M Reddy",
    email: "dr.divya.malur@example.com",
    phone: "9876543265",
    location: "Malur",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "DIVM2012",
    image: "https://picsum.photos/seed/divya65/200",
  },
  {
    id: "doc-seed-66",
    role: UserRole.DOCTOR,
    name: "Dr. Raghava T Kumar",
    email: "dr.raghava.malur@example.com",
    phone: "9876543266",
    location: "Malur",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "RAGT2008",
    image: "https://picsum.photos/seed/raghava66/200",
  },
  {
    id: "doc-seed-67",
    role: UserRole.DOCTOR,
    name: "Dr. Pooja N Shetty",
    email: "dr.pooja.malur@example.com",
    phone: "9876543267",
    location: "Malur",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 6,
    license: "POON2016",
    image: "https://picsum.photos/seed/pooja67/200",
  },
  // Bangarpet Doctors (10 doctors)
  {
    id: "doc-seed-68",
    role: UserRole.DOCTOR,
    name: "Dr. Kiran P Gowda",
    email: "dr.kiran.bangarpet@example.com",
    phone: "9876543268",
    location: "Bangarpet",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 11,
    license: "KIRP2011",
    image: "https://picsum.photos/seed/kiran68/200",
  },
  {
    id: "doc-seed-69",
    role: UserRole.DOCTOR,
    name: "Dr. Madhuri R Reddy",
    email: "dr.madhuri.bangarpet@example.com",
    phone: "9876543269",
    location: "Bangarpet",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 8,
    license: "MADR2014",
    image: "https://picsum.photos/seed/madhuri69/200",
  },
  {
    id: "doc-seed-70",
    role: UserRole.DOCTOR,
    name: "Dr. Sathish K Kumar",
    email: "dr.sathish.bangarpet@example.com",
    phone: "9876543270",
    location: "Bangarpet",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 15,
    license: "SATK2007",
    image: "https://picsum.photos/seed/sathish70/200",
  },
  {
    id: "doc-seed-71",
    role: UserRole.DOCTOR,
    name: "Dr. Vanitha M Prasad",
    email: "dr.vanitha.bangarpet@example.com",
    phone: "9876543271",
    location: "Bangarpet",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 9,
    license: "VANM2013",
    image: "https://picsum.photos/seed/vanitha71/200",
  },
  {
    id: "doc-seed-72",
    role: UserRole.DOCTOR,
    name: "Dr. Harish T Naik",
    email: "dr.harish.bangarpet@example.com",
    phone: "9876543272",
    location: "Bangarpet",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 12,
    license: "HART2010",
    image: "https://picsum.photos/seed/harish72/200",
  },
  {
    id: "doc-seed-73",
    role: UserRole.DOCTOR,
    name: "Dr. Rashmi S Shetty",
    email: "dr.rashmi.bangarpet@example.com",
    phone: "9876543273",
    location: "Bangarpet",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 7,
    license: "RASS2015",
    image: "https://picsum.photos/seed/rashmi73/200",
  },
  {
    id: "doc-seed-74",
    role: UserRole.DOCTOR,
    name: "Dr. Ganesh N Hebbar",
    email: "dr.ganesh.bangarpet@example.com",
    phone: "9876543274",
    location: "Bangarpet",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 13,
    license: "GANN2009",
    image: "https://picsum.photos/seed/ganesh74/200",
  },
  {
    id: "doc-seed-75",
    role: UserRole.DOCTOR,
    name: "Dr. Anuradha P Rao",
    email: "dr.anuradha.bangarpet@example.com",
    phone: "9876543275",
    location: "Bangarpet",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "ANUP2012",
    image: "https://picsum.photos/seed/anuradha75/200",
  },
  {
    id: "doc-seed-76",
    role: UserRole.DOCTOR,
    name: "Dr. Chandru K Bhat",
    email: "dr.chandru.bangarpet@example.com",
    phone: "9876543276",
    location: "Bangarpet",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "CHAK2008",
    image: "https://picsum.photos/seed/chandru76/200",
  },
  {
    id: "doc-seed-77",
    role: UserRole.DOCTOR,
    name: "Dr. Supriya T Kamath",
    email: "dr.supriya.bangarpet@example.com",
    phone: "9876543277",
    location: "Bangarpet",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 6,
    license: "SUPT2016",
    image: "https://picsum.photos/seed/supriya77/200",
  },
  // Mulbagal Doctors (8 doctors)
  {
    id: "doc-seed-78",
    role: UserRole.DOCTOR,
    name: "Dr. Ravi Shankar M",
    email: "dr.ravi.mulbagal@example.com",
    phone: "9876543278",
    location: "Mulbagal",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 12,
    license: "RAVM2010",
    image: "https://picsum.photos/seed/ravi78/200",
  },
  {
    id: "doc-seed-79",
    role: UserRole.DOCTOR,
    name: "Dr. Lakshmi Devi N",
    email: "dr.lakshmi.mulbagal@example.com",
    phone: "9876543279",
    location: "Mulbagal",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 8,
    license: "LAKN2014",
    image: "https://picsum.photos/seed/lakshmi79/200",
  },
  {
    id: "doc-seed-80",
    role: UserRole.DOCTOR,
    name: "Dr. Suresh Babu K",
    email: "dr.suresh.mulbagal@example.com",
    phone: "9876543280",
    location: "Mulbagal",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 16,
    license: "SURK2006",
    image: "https://picsum.photos/seed/suresh80/200",
  },
  {
    id: "doc-seed-81",
    role: UserRole.DOCTOR,
    name: "Dr. Anjali Kumari P",
    email: "dr.anjali.mulbagal@example.com",
    phone: "9876543281",
    location: "Mulbagal",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 7,
    license: "ANJP2015",
    image: "https://picsum.photos/seed/anjali81/200",
  },
  {
    id: "doc-seed-82",
    role: UserRole.DOCTOR,
    name: "Dr. Mahendra Kumar T",
    email: "dr.mahendra.mulbagal@example.com",
    phone: "9876543282",
    location: "Mulbagal",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 13,
    license: "MAHT2009",
    image: "https://picsum.photos/seed/mahendra82/200",
  },
  {
    id: "doc-seed-83",
    role: UserRole.DOCTOR,
    name: "Dr. Shobha Rani S",
    email: "dr.shobha.mulbagal@example.com",
    phone: "9876543283",
    location: "Mulbagal",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 9,
    license: "SHOS2013",
    image: "https://picsum.photos/seed/shobha83/200",
  },
  {
    id: "doc-seed-84",
    role: UserRole.DOCTOR,
    name: "Dr. Narasimha R",
    email: "dr.narasimha.mulbagal@example.com",
    phone: "9876543284",
    location: "Mulbagal",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 11,
    license: "NARR2011",
    image: "https://picsum.photos/seed/narasimha84/200",
  },
  {
    id: "doc-seed-85",
    role: UserRole.DOCTOR,
    name: "Dr. Vasantha Kumari M",
    email: "dr.vasantha.mulbagal@example.com",
    phone: "9876543285",
    location: "Mulbagal",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "VASM2012",
    image: "https://picsum.photos/seed/vasantha85/200",
  },
  // Srinivasapura Doctors (8 doctors)
  {
    id: "doc-seed-86",
    role: UserRole.DOCTOR,
    name: "Dr. Krishna Murthy A",
    email: "dr.krishna.srinivasapura@example.com",
    phone: "9876543286",
    location: "Srinivasapura",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 14,
    license: "KRIA2008",
    image: "https://picsum.photos/seed/krishna86/200",
  },
  {
    id: "doc-seed-87",
    role: UserRole.DOCTOR,
    name: "Dr. Sarojini Devi R",
    email: "dr.sarojini.srinivasapura@example.com",
    phone: "9876543287",
    location: "Srinivasapura",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 9,
    license: "SAR2013",
    image: "https://picsum.photos/seed/sarojini87/200",
  },
  // Bangalore Doctors
  {
    id: "doc-seed-88",
    role: UserRole.DOCTOR,
    name: "Dr. Arun Kumar M",
    email: "dr.arun.bangalore@example.com",
    phone: "9876543288",
    location: "Bangalore",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 12,
    license: "ARUM2010",
    image: "https://picsum.photos/seed/arun88/200",
  },
  {
    id: "doc-seed-89",
    role: UserRole.DOCTOR,
    name: "Dr. Priyanka R Nair",
    email: "dr.priyanka.bangalore@example.com",
    phone: "9876543289",
    location: "Bangalore",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 8,
    license: "PRIR2014",
    image: "https://picsum.photos/seed/priyanka89/200",
  },
  // Mysore Doctors
  {
    id: "doc-seed-90",
    role: UserRole.DOCTOR,
    name: "Dr. Suresh K Rao",
    email: "dr.suresh.mysore@example.com",
    phone: "9876543290",
    location: "Mysore",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 15,
    license: "SURK2007",
    image: "https://picsum.photos/seed/suresh90/200",
  },
  {
    id: "doc-seed-91",
    role: UserRole.DOCTOR,
    name: "Dr. Lakshmi S Iyer",
    email: "dr.lakshmi.mysore@example.com",
    phone: "9876543291",
    location: "Mysore",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 9,
    license: "LAKS2013",
    image: "https://picsum.photos/seed/lakshmi91/200",
  },
  // Hubli Doctors
  {
    id: "doc-seed-92",
    role: UserRole.DOCTOR,
    name: "Dr. Rajesh T Patil",
    email: "dr.rajesh.hubli@example.com",
    phone: "9876543292",
    location: "Hubli",
    qualification: "MBBS, MS (Orthopedics)",
    specialization: "Orthopedic Surgeon",
    experience: 11,
    license: "RAJT2011",
    image: "https://picsum.photos/seed/rajesh92/200",
  },
  {
    id: "doc-seed-93",
    role: UserRole.DOCTOR,
    name: "Dr. Anitha M Desai",
    email: "dr.anitha.hubli@example.com",
    phone: "9876543293",
    location: "Hubli",
    qualification: "MBBS, MD (Dermatology)",
    specialization: "Dermatologist",
    experience: 7,
    license: "ANIM2015",
    image: "https://picsum.photos/seed/anitha93/200",
  },
  // Mangalore Doctors
  {
    id: "doc-seed-94",
    role: UserRole.DOCTOR,
    name: "Dr. Prakash N Shetty",
    email: "dr.prakash.mangalore@example.com",
    phone: "9876543294",
    location: "Mangalore",
    qualification: "MBBS, MS (ENT)",
    specialization: "ENT Specialist",
    experience: 13,
    license: "PRAN2009",
    image: "https://picsum.photos/seed/prakash94/200",
  },
  {
    id: "doc-seed-95",
    role: UserRole.DOCTOR,
    name: "Dr. Shweta R Kamath",
    email: "dr.shweta.mangalore@example.com",
    phone: "9876543295",
    location: "Mangalore",
    qualification: "MBBS, MD (Psychiatry)",
    specialization: "Psychiatrist",
    experience: 10,
    license: "SHWR2012",
    image: "https://picsum.photos/seed/shweta95/200",
  },
  // Belgaum Doctors
  {
    id: "doc-seed-96",
    role: UserRole.DOCTOR,
    name: "Dr. Mahesh K Kulkarni",
    email: "dr.mahesh.belgaum@example.com",
    phone: "9876543296",
    location: "Belgaum",
    qualification: "MBBS, MS (General Surgery)",
    specialization: "General Surgeon",
    experience: 14,
    license: "MAHK2008",
    image: "https://picsum.photos/seed/mahesh96/200",
  },
  {
    id: "doc-seed-97",
    role: UserRole.DOCTOR,
    name: "Dr. Sunanda P Patil",
    email: "dr.sunanda.belgaum@example.com",
    phone: "9876543297",
    location: "Belgaum",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 6,
    license: "SUNP2016",
    image: "https://picsum.photos/seed/sunanda97/200",
  },
  // Gulbarga Doctors
  {
    id: "doc-seed-98",
    role: UserRole.DOCTOR,
    name: "Dr. Irfan A Khan",
    email: "dr.irfan.gulbarga@example.com",
    phone: "9876543298",
    location: "Gulbarga",
    qualification: "MBBS, MD (Neurology)",
    specialization: "Neurologist",
    experience: 12,
    license: "IRFA2010",
    image: "https://picsum.photos/seed/irfan98/200",
  },
  {
    id: "doc-seed-99",
    role: UserRole.DOCTOR,
    name: "Dr. Fatima B Shaikh",
    email: "dr.fatima.gulbarga@example.com",
    phone: "9876543299",
    location: "Gulbarga",
    qualification: "MBBS, MD (Anesthesiology)",
    specialization: "Anesthesiologist",
    experience: 8,
    license: "FATB2014",
    image: "https://picsum.photos/seed/fatima99/200",
  },
  // Davanagere Doctors
  {
    id: "doc-seed-100",
    role: UserRole.DOCTOR,
    name: "Dr. Chandru S Gowda",
    email: "dr.chandru.davanagere@example.com",
    phone: "9876543300",
    location: "Davanagere",
    qualification: "MBBS, MS (Urology)",
    specialization: "Urologist",
    experience: 11,
    license: "CHAS2011",
    image: "https://picsum.photos/seed/chandru100/200",
  },
  {
    id: "doc-seed-101",
    role: UserRole.DOCTOR,
    name: "Dr. Manjula R Hegde",
    email: "dr.manjula.davanagere@example.com",
    phone: "9876543301",
    location: "Davanagere",
    qualification: "MBBS, MD (Radiology)",
    specialization: "Radiologist",
    experience: 9,
    license: "MANR2013",
    image: "https://picsum.photos/seed/manjula101/200",
  },
  // Bellary Doctors
  {
    id: "doc-seed-102",
    role: UserRole.DOCTOR,
    name: "Dr. Ramesh T Reddy",
    email: "dr.ramesh.bellary@example.com",
    phone: "9876543302",
    location: "Bellary",
    qualification: "MBBS, MS (Cardiothoracic Surgery)",
    specialization: "Cardiothoracic Surgeon",
    experience: 16,
    license: "RAMT2006",
    image: "https://picsum.photos/seed/ramesh102/200",
  },
  {
    id: "doc-seed-103",
    role: UserRole.DOCTOR,
    name: "Dr. Kavita M Naik",
    email: "dr.kavita.bellary@example.com",
    phone: "9876543303",
    location: "Bellary",
    qualification: "MBBS, MS (Ophthalmology)",
    specialization: "Eye Specialist",
    experience: 7,
    license: "KAVM2015",
    image: "https://picsum.photos/seed/kavita103/200",
  },
  // Shimoga Doctors
  {
    id: "doc-seed-104",
    role: UserRole.DOCTOR,
    name: "Dr. Sathish N Rao",
    email: "dr.sathish.shimoga@example.com",
    phone: "9876543304",
    location: "Shimoga",
    qualification: "MBBS, MD (General Medicine)",
    specialization: "General Physician",
    experience: 13,
    license: "SATN2009",
    image: "https://picsum.photos/seed/sathish104/200",
  },
  {
    id: "doc-seed-105",
    role: UserRole.DOCTOR,
    name: "Dr. Deepa K Shetty",
    email: "dr.deepa.shimoga@example.com",
    phone: "9876543305",
    location: "Shimoga",
    qualification: "MBBS, MS (Gynecology)",
    specialization: "Gynecologist",
    experience: 8,
    license: "DEEK2014",
    image: "https://picsum.photos/seed/deepa105/200",
  },
  // Tumkur Doctors
  {
    id: "doc-seed-106",
    role: UserRole.DOCTOR,
    name: "Dr. Gopal R Kumar",
    email: "dr.gopal.tumkur@example.com",
    phone: "9876543306",
    location: "Tumkur",
    qualification: "MBBS, MD (Cardiology)",
    specialization: "Cardiologist",
    experience: 15,
    license: "GOPR2007",
    image: "https://picsum.photos/seed/gopal106/200",
  },
  {
    id: "doc-seed-107",
    role: UserRole.DOCTOR,
    name: "Dr. Vanitha S Prasad",
    email: "dr.vanitha.tumkur@example.com",
    phone: "9876543307",
    location: "Tumkur",
    qualification: "MBBS, MD (Pediatrics)",
    specialization: "Pediatrician",
    experience: 9,
    license: "VANS2013",
    image: "https://picsum.photos/seed/vanitha107/200",
  },
];

const defaultDoctorPasswords = defaultDoctors.reduce((acc, doc) => {
  acc[doc.id] = "Doctor@123";
  return acc;
}, {} as Record<string, string>);

// Add 15 default shops (5 existing + 10 new)
const defaultShops: Shop[] = [
  {
    id: "shop-1",
    role: UserRole.SHOP,
    shopName: "HealthFirst Pharmacy",
    ownerName: "Charlie Brown",
    license: "LIC12345",
    yearsActive: 10,
    location: "Kolar",
    email: "shop1@test.com",
    phone: "7778889999",
    address: {
      fullName: "Charlie Brown",
      building: "Shop No. 12",
      street: "MG Road",
      city: "Kolar",
      pincode: "563101",
      landmark: "Near City Hospital",
    },
  },
  {
    id: "shop-2",
    role: UserRole.SHOP,
    shopName: "MediCare Pharmacy",
    ownerName: "Rajesh Kumar",
    license: "LIC12346",
    yearsActive: 8,
    location: "Bangalore",
    email: "shop2@test.com",
    phone: "7778889998",
    address: {
      fullName: "Rajesh Kumar",
      building: "No. 45",
      street: "Brigade Road",
      city: "Bangalore",
      pincode: "560001",
      landmark: "Opposite Metro Station",
    },
  },
  {
    id: "shop-3",
    role: UserRole.SHOP,
    shopName: "City Medical Store",
    ownerName: "Priya Sharma",
    license: "LIC12347",
    yearsActive: 12,
    location: "Mysore",
    email: "shop3@test.com",
    phone: "7778889997",
    address: {
      fullName: "Priya Sharma",
      building: "Shop No. 23",
      street: "Sayyaji Rao Road",
      city: "Mysore",
      pincode: "570001",
      landmark: "Near Palace",
    },
  },
  {
    id: "shop-4",
    role: UserRole.SHOP,
    shopName: "Apollo Pharmacy",
    ownerName: "Anil Reddy",
    license: "LIC12348",
    yearsActive: 15,
    location: "Hyderabad",
    email: "shop4@test.com",
    phone: "7778889996",
    address: {
      fullName: "Anil Reddy",
      building: "No. 78",
      street: "Banjara Hills",
      city: "Hyderabad",
      pincode: "500034",
      landmark: "Near Apollo Hospital",
    },
  },
  {
    id: "shop-5",
    role: UserRole.SHOP,
    shopName: "Wellness Forever",
    ownerName: "Sneha Patel",
    license: "LIC12349",
    yearsActive: 6,
    location: "Mumbai",
    email: "shop5@test.com",
    phone: "7778889995",
    address: {
      fullName: "Sneha Patel",
      building: "Shop No. 5",
      street: "Linking Road",
      city: "Mumbai",
      pincode: "400052",
      landmark: "Near Bandra Station",
    },
  },
  // New shops 6-15
  {
    id: "shop-6",
    role: UserRole.SHOP,
    shopName: "LifeLine Medicals",
    ownerName: "Vikram Singh",
    license: "LIC12350",
    yearsActive: 9,
    location: "Delhi",
    email: "shop6@test.com",
    phone: "7778889994",
    address: {
      fullName: "Vikram Singh",
      building: "No. 34",
      street: "Connaught Place",
      city: "Delhi",
      pincode: "110001",
      landmark: "Near Central Park",
    },
  },
  {
    id: "shop-7",
    role: UserRole.SHOP,
    shopName: "CarePlus Pharmacy",
    ownerName: "Ananya Desai",
    license: "LIC12351",
    yearsActive: 7,
    location: "Chennai",
    email: "shop7@test.com",
    phone: "7778889993",
    address: {
      fullName: "Ananya Desai",
      building: "Shop No. 56",
      street: "Anna Salai",
      city: "Chennai",
      pincode: "600002",
      landmark: "Near T Nagar",
    },
  },
  {
    id: "shop-8",
    role: UserRole.SHOP,
    shopName: "MediPlus Store",
    ownerName: "Rohit Verma",
    license: "LIC12352",
    yearsActive: 11,
    location: "Kolkata",
    email: "shop8@test.com",
    phone: "7778889992",
    address: {
      fullName: "Rohit Verma",
      building: "No. 89",
      street: "Park Street",
      city: "Kolkata",
      pincode: "700016",
      landmark: "Near Victoria Memorial",
    },
  },
  {
    id: "shop-9",
    role: UserRole.SHOP,
    shopName: "HealthMart",
    ownerName: "Priyanka Reddy",
    license: "LIC12353",
    yearsActive: 8,
    location: "Pune",
    email: "shop9@test.com",
    phone: "7778889991",
    address: {
      fullName: "Priyanka Reddy",
      building: "Shop No. 67",
      street: "FC Road",
      city: "Pune",
      pincode: "411004",
      landmark: "Near College",
    },
  },
  {
    id: "shop-10",
    role: UserRole.SHOP,
    shopName: "QuickMed Pharmacy",
    ownerName: "Arjun Mehta",
    license: "LIC12354",
    yearsActive: 5,
    location: "Ahmedabad",
    email: "shop10@test.com",
    phone: "7778889990",
    address: {
      fullName: "Arjun Mehta",
      building: "No. 23",
      street: "CG Road",
      city: "Ahmedabad",
      pincode: "380009",
      landmark: "Near Law Garden",
    },
  },
  {
    id: "shop-11",
    role: UserRole.SHOP,
    shopName: "TrustCare Medicals",
    ownerName: "Neha Gupta",
    license: "LIC12355",
    yearsActive: 12,
    location: "Lucknow",
    email: "shop11@test.com",
    phone: "7778889989",
    address: {
      fullName: "Neha Gupta",
      building: "Shop No. 45",
      street: "Hazratganj",
      city: "Lucknow",
      pincode: "226001",
      landmark: "Near Clock Tower",
    },
  },
  {
    id: "shop-12",
    role: UserRole.SHOP,
    shopName: "Prime Pharmacy",
    ownerName: "Sanjay Joshi",
    license: "LIC12356",
    yearsActive: 10,
    location: "Jaipur",
    email: "shop12@test.com",
    phone: "7778889988",
    address: {
      fullName: "Sanjay Joshi",
      building: "No. 78",
      street: "MI Road",
      city: "Jaipur",
      pincode: "302001",
      landmark: "Near Hawa Mahal",
    },
  },
  {
    id: "shop-13",
    role: UserRole.SHOP,
    shopName: "MediExpress",
    ownerName: "Kavya Nair",
    license: "LIC12357",
    yearsActive: 6,
    location: "Kochi",
    email: "shop13@test.com",
    phone: "7778889987",
    address: {
      fullName: "Kavya Nair",
      building: "Shop No. 34",
      street: "MG Road",
      city: "Kochi",
      pincode: "682011",
      landmark: "Near Marine Drive",
    },
  },
  {
    id: "shop-14",
    role: UserRole.SHOP,
    shopName: "HealthPlus Store",
    ownerName: "Rahul Sharma",
    license: "LIC12358",
    yearsActive: 9,
    location: "Chandigarh",
    email: "shop14@test.com",
    phone: "7778889986",
    address: {
      fullName: "Rahul Sharma",
      building: "No. 56",
      street: "Sector 17",
      city: "Chandigarh",
      pincode: "160017",
      landmark: "Near Elante Mall",
    },
  },
  {
    id: "shop-15",
    role: UserRole.SHOP,
    shopName: "CareFirst Pharmacy",
    ownerName: "Pooja Patel",
    license: "LIC12359",
    yearsActive: 7,
    location: "Surat",
    email: "shop15@test.com",
    phone: "7778889985",
    address: {
      fullName: "Pooja Patel",
      building: "Shop No. 12",
      street: "Athwa Lines",
      city: "Surat",
      pincode: "395001",
      landmark: "Near VR Mall",
    },
  },
];

const defaultShopPasswords = defaultShops.reduce((acc, shop) => {
  acc[shop.id] = "Shop@123";
  return acc;
}, {} as Record<string, string>);

// Common medicines list (50 general medicines)
const commonMedicines = [
  { name: "Paracetamol 500mg", price: 5.99, minOrderQuantity: 1 },
  { name: "Dolo 650mg", price: 7.5, minOrderQuantity: 1 },
  { name: "Crocin 500mg", price: 6.25, minOrderQuantity: 1 },
  { name: "Aspirin 75mg", price: 8.99, minOrderQuantity: 1 },
  { name: "Ibuprofen 400mg", price: 12.5, minOrderQuantity: 1 },
  { name: "Cetirizine 10mg", price: 4.75, minOrderQuantity: 1 },
  { name: "Levocetirizine 5mg", price: 6.8, minOrderQuantity: 1 },
  { name: "Omeprazole 20mg", price: 15.25, minOrderQuantity: 1 },
  { name: "Pantoprazole 40mg", price: 18.5, minOrderQuantity: 1 },
  { name: "Ranitidine 150mg", price: 9.99, minOrderQuantity: 1 },
  { name: "Amoxicillin 500mg", price: 22.75, minOrderQuantity: 10 },
  { name: "Azithromycin 500mg", price: 45.0, minOrderQuantity: 3 },
  { name: "Ciprofloxacin 500mg", price: 28.5, minOrderQuantity: 1 },
  { name: "Doxycycline 100mg", price: 32.25, minOrderQuantity: 1 },
  { name: "Metronidazole 400mg", price: 14.8, minOrderQuantity: 1 },
  { name: "Atorvastatin 10mg", price: 25.99, minOrderQuantity: 1 },
  { name: "Rosuvastatin 10mg", price: 29.5, minOrderQuantity: 1 },
  { name: "Metformin 500mg", price: 8.25, minOrderQuantity: 1 },
  { name: "Glibenclamide 5mg", price: 12.75, minOrderQuantity: 1 },
  { name: "Losartan 50mg", price: 18.99, minOrderQuantity: 1 },
  { name: "Telmisartan 40mg", price: 22.5, minOrderQuantity: 1 },
  { name: "Amlodipine 5mg", price: 7.8, minOrderQuantity: 1 },
  { name: "Atenolol 50mg", price: 9.25, minOrderQuantity: 1 },
  { name: "Clopidogrel 75mg", price: 35.0, minOrderQuantity: 1 },
  { name: "Warfarin 5mg", price: 16.5, minOrderQuantity: 1 },
  { name: "Levothyroxine 50mcg", price: 19.75, minOrderQuantity: 1 },
  { name: "Prednisolone 5mg", price: 11.25, minOrderQuantity: 1 },
  { name: "Dexamethasone 0.5mg", price: 8.5, minOrderQuantity: 1 },
  { name: "Vitamin C 1000mg", price: 8.75, minOrderQuantity: 1 },
  { name: "Vitamin D3 1000IU", price: 12.99, minOrderQuantity: 1 },
  { name: "Calcium 500mg", price: 6.5, minOrderQuantity: 1 },
  { name: "Iron Supplement", price: 14.25, minOrderQuantity: 1 },
  { name: "Multivitamin Capsules", price: 18.25, minOrderQuantity: 1 },
  { name: "Zinc Supplement", price: 9.8, minOrderQuantity: 1 },
  { name: "Cough Syrup 100ml", price: 12.5, minOrderQuantity: 1 },
  { name: "Cold & Flu Tablets", price: 15.75, minOrderQuantity: 1 },
  { name: "Antacid Tablets", price: 6.25, minOrderQuantity: 1 },
  { name: "Laxative Syrup", price: 11.5, minOrderQuantity: 1 },
  { name: "ORS Powder", price: 4.99, minOrderQuantity: 1 },
  { name: "Pain Relief Gel", price: 15.99, minOrderQuantity: 1 },
  { name: "Antiseptic Cream", price: 8.25, minOrderQuantity: 1 },
  { name: "Antifungal Cream", price: 13.75, minOrderQuantity: 1 },
  { name: "Hydrocortisone Cream", price: 10.5, minOrderQuantity: 1 },
  { name: "Eye Drops", price: 7.25, minOrderQuantity: 1 },
  { name: "Nasal Spray", price: 9.8, minOrderQuantity: 1 },
  { name: "Inhaler", price: 45.0, minOrderQuantity: 1 },
  { name: "Blood Pressure Monitor", price: 45.5, minOrderQuantity: 1 },
  { name: "Thermometer Digital", price: 12.99, minOrderQuantity: 1 },
  { name: "Diabetes Test Strips", price: 22.75, minOrderQuantity: 10 },
  { name: "First Aid Kit", price: 35.0, minOrderQuantity: 1 },
];

// Generate 50 medicines for each of the 15 shops (750 medicines total)
const generateMedicinesForAllShops = () => {
  const allMedicines: Medicine[] = [];
  let medicineIdCounter = 1;

  defaultShops.forEach((shop) => {
    commonMedicines.forEach((med) => {
      // Add some price variation between shops (±10%)
      const priceVariation = 1 + (Math.random() * 0.2 - 0.1); // ±10% variation
      const variedPrice = Math.round(med.price * priceVariation * 100) / 100;

      allMedicines.push({
        id: `med-${medicineIdCounter}`,
        shopId: shop.id,
        shopName: shop.shopName,
        name: med.name,
        price: variedPrice,
        minOrderQuantity: med.minOrderQuantity,
        image: `https://picsum.photos/seed/med${medicineIdCounter}/300`,
        dateAdded: new Date(
          Date.now() - Math.floor(Math.random() * 365) * 24 * 60 * 60 * 1000
        )
          .toISOString()
          .split("T")[0],
      });
      medicineIdCounter++;
    });
  });

  return allMedicines;
};

const defaultMedicines = generateMedicinesForAllShops();

const defaultDB = {
  users: [
    {
      id: "admin-1",
      role: UserRole.ADMIN,
      username: "admin",
      email: "admin@test.com",
      phone: "0000000000",
    },
    {
      id: "patient-1",
      role: UserRole.PATIENT,
      firstName: "John",
      lastName: "Doe",
      age: 35,
      gender: "male",
      location: "Kolar",
      email: "john@test.com",
      phone: "1234567890",
      address: undefined,
    },
    ...defaultDoctors,
    ...defaultShops,
  ] as User[],
  passwords: {
    "admin-1": "admin",
    "patient-1": "password",
    ...defaultDoctorPasswords,
    ...defaultShopPasswords,
  } as Record<string, string>,
  medicines: defaultMedicines,
  appointments: [] as Appointment[],
  orders: [] as Order[],
  messages: [] as ContactMessage[],
};

const getDB = () => {
  try {
    const dbString = localStorage.getItem(DB_KEY);
    if (dbString) {
      const parsedDb = JSON.parse(dbString);

      // Migration: Remove old foreign doctors
      const foreignDoctorIds = ["doctor-1", "doctor-2"];
      const userCountBefore = parsedDb.users.length;

      parsedDb.users = parsedDb.users.filter(
        (u: User) => !foreignDoctorIds.includes(u.id)
      );

      if (parsedDb.users.length < userCountBefore) {
        console.log(
          "Migration: Removed foreign doctor accounts from local storage."
        );
        delete parsedDb.passwords["doctor-1"];
        delete parsedDb.passwords["doctor-2"];
      }

      // IMPORTANT: Ensure all default doctors exist
      const existingDoctorIds = new Set(
        parsedDb.users
          .filter((u: User) => u.role === UserRole.DOCTOR)
          .map((d: User) => d.id)
      );

      const missingDoctors = defaultDoctors.filter(
        (doc) => !existingDoctorIds.has(doc.id)
      );

      if (missingDoctors.length > 0) {
        console.log(
          `Adding ${missingDoctors.length} missing doctors to database`
        );
        parsedDb.users.push(...missingDoctors);
        missingDoctors.forEach((doc) => {
          parsedDb.passwords[doc.id] = defaultDoctorPasswords[doc.id];
        });
      }

      // IMPORTANT: Ensure all default shops exist
      const existingShopIds = new Set(
        parsedDb.users
          .filter((u: User) => u.role === UserRole.SHOP)
          .map((s: User) => s.id)
      );

      const missingShops = defaultShops.filter(
        (shop) => !existingShopIds.has(shop.id)
      );

      if (missingShops.length > 0) {
        console.log(`Adding ${missingShops.length} missing shops to database`);
        parsedDb.users.push(...missingShops);
        missingShops.forEach((shop) => {
          parsedDb.passwords[shop.id] = defaultShopPasswords[shop.id];
        });
      }

      // IMPORTANT: Ensure all default medicines exist
      const existingMedicineIds = new Set(
        parsedDb.medicines.map((m: Medicine) => m.id)
      );

      const missingMedicines = defaultMedicines.filter(
        (med) => !existingMedicineIds.has(med.id)
      );

      if (missingMedicines.length > 0) {
        console.log(
          `Adding ${missingMedicines.length} missing medicines to database`
        );
        parsedDb.medicines.push(...missingMedicines);
      }

      saveDB(parsedDb);
      return parsedDb;
    }
  } catch (e) {
    console.error("Failed to parse DB from localStorage", e);
  }
  return JSON.parse(JSON.stringify(defaultDB));
};

const saveDB = (db: any) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Seed DB if it doesn't exist
if (!localStorage.getItem(DB_KEY)) {
  saveDB(defaultDB);
}

// --- API Implementation ---

const simulateDelay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

const findUser = (db: any, identifier: string): User | undefined => {
  return db.users.find((u: User) => {
    if (u.role === UserRole.ADMIN) {
      return (u as Admin).username === identifier;
    }
    return u.email === identifier || u.phone === identifier;
  });
};

const formatAddress = (address: Address): string => {
  return `${address.fullName}, ${address.building}, ${address.street}, ${
    address.city
  }, ${address.pincode}${address.landmark ? ", " + address.landmark : ""}`;
};

export const api = {
  async login(credentials: Credentials, role: UserRole): Promise<User> {
    await simulateDelay();
    const db = getDB();
    const user = findUser(db, credentials.identifier);

    if (!user || user.role !== role) {
      throw new Error("Account not found. Please sign up.");
    }

    if (db.passwords[user.id] !== credentials.password) {
      throw new Error("Invalid password.");
    }

    return user;
  },

  async signup(userData: any, role: UserRole): Promise<User> {
    await simulateDelay();
    const db = getDB();

    // Store password before removing it
    const userPassword = userData.password;

    // Check for existing users
    const existingUser = db.users.find(
      (u: User) => u.email === userData.email || u.phone === userData.phone
    );

    if (existingUser) {
      throw new Error("Email or phone already in use. Please log in.");
    }

    // Remove password from userData
    const { password, ...userDataWithoutPassword } = userData;

    // Create new user
    const newUser: User = {
      id: crypto.randomUUID(),
      role,
      ...userDataWithoutPassword,
    } as User;

    // Add user and password
    db.users.push(newUser);
    db.passwords[newUser.id] = userPassword;

    saveDB(db);
    return newUser;
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    await simulateDelay(300);
    const db = getDB();
    const userIndex = db.users.findIndex((u: User) => u.id === userId);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    // Prevent changing role or id
    const { role, id, ...safeUpdates } = updates as any;

    const updatedUser = { ...db.users[userIndex], ...safeUpdates };
    db.users[userIndex] = updatedUser;

    saveDB(db);
    return updatedUser;
  },

  async getPatients(): Promise<Patient[]> {
    await simulateDelay();
    return getDB().users.filter((u: User) => u.role === UserRole.PATIENT);
  },

  async getDoctors(): Promise<Doctor[]> {
    await simulateDelay();
    const db = getDB();
    const doctors = db.users.filter((u: User) => u.role === UserRole.DOCTOR);
    console.log("📋 Total doctors in database:", doctors.length);
    console.log("📋 Doctors list:", doctors);
    return doctors;
  },

  async getShops(): Promise<Shop[]> {
    await simulateDelay();
    const db = getDB();
    const shops = db.users.filter((u: User) => u.role === UserRole.SHOP);
    console.log("🏪 Total shops in database:", shops.length);
    console.log("🏪 Shops list:", shops);
    return shops;
  },

  async getContactMessages(): Promise<ContactMessage[]> {
    await simulateDelay();
    return getDB().messages;
  },

  async submitContactForm(
    formData: Omit<ContactMessage, "id" | "timestamp">
  ): Promise<ContactMessage> {
    await simulateDelay();
    const db = getDB();
    const newMessage: ContactMessage = {
      ...formData,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    db.messages.push(newMessage);
    saveDB(db);
    return newMessage;
  },

  async getMedicines(): Promise<Medicine[]> {
    await simulateDelay();
    const db = getDB();
    const medicines = db.medicines;
    console.log("💊 Total medicines in database:", medicines.length);
    console.log("💊 Medicines list:", medicines);
    return medicines;
  },

  async getMedicinesByShop(shopId: string): Promise<Medicine[]> {
    await simulateDelay();
    const db = getDB();
    const medicines = db.medicines.filter((m: Medicine) => m.shopId === shopId);
    console.log(`💊 Medicines for shop ${shopId}:`, medicines);
    return medicines;
  },

  async addMedicine(
    medicineData: Omit<Medicine, "id" | "shopName" | "dateAdded">
  ): Promise<Medicine> {
    await simulateDelay();
    const db = getDB();
    const shop = db.users.find(
      (u: User) => u.id === medicineData.shopId && u.role === UserRole.SHOP
    ) as Shop;
    if (!shop) throw new Error("Shop not found");

    const newMedicine: Medicine = {
      ...medicineData,
      id: crypto.randomUUID(),
      shopName: shop.shopName,
      dateAdded: new Date().toISOString().split("T")[0],
    };
    db.medicines.push(newMedicine);
    saveDB(db);
    return newMedicine;
  },

  async bookAppointment(appData: any): Promise<Appointment> {
    await simulateDelay();
    const db = getDB();
    const patient = db.users.find(
      (u: User) => u.id === appData.patientId
    ) as Patient;
    const doctor = db.users.find(
      (u: User) => u.id === appData.doctorId
    ) as Doctor;
    if (!patient || !doctor) throw new Error("Patient or Doctor not found");

    // --- Validation Logic ---
    const requestedSlotTime = new Date(`${appData.date}T${appData.time}:00`);
    if (isNaN(requestedSlotTime.getTime())) {
      throw new Error("Invalid date or time provided.");
    }
    const fifteenMinutes = 15 * 60 * 1000;

    for (const app of db.appointments) {
      // 1. Per-doctor double-booking check
      if (
        app.doctorId === appData.doctorId &&
        app.date === appData.date &&
        app.time === appData.time
      ) {
        throw new Error("Slot already booked. Please choose another time.");
      }
      // 2. Global 15-minute gap rule check
      const existingSlotTime = new Date(`${app.date}T${app.time}:00`);
      const timeDifference = Math.abs(
        requestedSlotTime.getTime() - existingSlotTime.getTime()
      );
      if (timeDifference < fifteenMinutes) {
        throw new Error(
          "Please select a slot at least 15 minutes apart from other bookings."
        );
      }
    }
    // --- End Validation ---

    const newAppointment: Appointment = {
      id: crypto.randomUUID(),
      patientId: patient.id,
      patientName: appData.patientName,
      patientEmail: patient.email,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization || doctor.qualification,
      date: appData.date,
      time: appData.time,
      status: "booked",
      createdAt: new Date().toISOString(),
    };
    db.appointments.push(newAppointment);
    saveDB(db);
    return newAppointment;
  },

  async cancelAppointment(appointmentId: string): Promise<Appointment> {
    await simulateDelay();
    const db = getDB();
    const appointment = db.appointments.find(
      (a: Appointment) => a.id === appointmentId
    );
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    if (appointment.status !== "booked") {
      throw new Error("Only booked appointments can be cancelled.");
    }
    appointment.status = "cancelled";
    saveDB(db);
    return appointment;
  },

  async updateAppointmentStatus(
    appointmentId: string,
    status: Appointment["status"]
  ): Promise<Appointment> {
    await simulateDelay();
    const db = getDB();
    const appointment = db.appointments.find(
      (a: Appointment) => a.id === appointmentId
    );
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    appointment.status = status;
    saveDB(db);
    return appointment;
  },

  async getAppointmentsForPatient(patientId: string): Promise<Appointment[]> {
    await simulateDelay();
    return getDB().appointments.filter(
      (a: Appointment) => a.patientId === patientId
    );
  },

  async getAppointmentsForDoctor(doctorId: string): Promise<Appointment[]> {
    await simulateDelay();
    return getDB().appointments.filter(
      (a: Appointment) => a.doctorId === doctorId
    );
  },

  async getAllAppointments(): Promise<Appointment[]> {
    await simulateDelay();
    const db = getDB();
    // To handle old data that doesn't have the new fields, let's enrich it on the fly
    return db.appointments.map((app: Appointment) => {
      const patient = db.users.find(
        (u: User) => u.id === app.patientId
      ) as Patient;
      const doctor = db.users.find(
        (u: User) => u.id === app.doctorId
      ) as Doctor;
      return {
        ...app,
        patientEmail: app.patientEmail || patient?.email || "N/A",
        doctorSpecialization:
          app.doctorSpecialization ||
          doctor?.specialization ||
          doctor?.qualification ||
          "N/A",
        patientAddress: patient?.address
          ? formatAddress(patient.address)
          : "N/A",
        doctorAddress: doctor?.location || "N/A",
        createdAt:
          app.createdAt ||
          new Date(new Date(app.date).getTime() - 86400000).toISOString(),
      };
    });
  },

  async placeOrder(
    orderData: any
  ): Promise<{ order: Order; updatedPatient: Patient | null }> {
    await simulateDelay();
    const db = getDB();
    const medicine = db.medicines.find(
      (m: Medicine) => m.id === orderData.medicineId
    );
    if (!medicine) throw new Error("Medicine not found");

    const patientIndex = db.users.findIndex(
      (u: User) => u.id === orderData.patientId
    );
    const patient = db.users[patientIndex] as Patient;
    if (!patient) throw new Error("Patient not found");

    let patientWasUpdated = false;
    // Save address to patient profile if it's new
    if (orderData.addressObject) {
      patient.address = orderData.addressObject;
      db.users[patientIndex] = patient;
      patientWasUpdated = true;
    }

    const newOrder: Order = {
      id: crypto.randomUUID(),
      patientId: orderData.patientId,
      patientName: `${patient.firstName} ${patient.lastName}`,
      shopId: orderData.shopId,
      shopName: medicine.shopName,
      medicineId: orderData.medicineId,
      medicineName: medicine.name,
      quantity: orderData.quantity,
      totalPrice: medicine.price * orderData.quantity,
      address: formatAddress(patient.address!),
      paymentMethod: orderData.paymentMethod,
      utr: orderData.utr,
      timestamp: new Date().toISOString(),
    };
    db.orders.push(newOrder);
    saveDB(db);
    return {
      order: newOrder,
      updatedPatient: patientWasUpdated ? patient : null,
    };
  },

  async getOrdersForPatient(patientId: string): Promise<Order[]> {
    await simulateDelay();
    return getDB().orders.filter((o: Order) => o.patientId === patientId);
  },

  async getOrdersForShop(shopId: string): Promise<Order[]> {
    await simulateDelay();
    return getDB().orders.filter((o: Order) => o.shopId === shopId);
  },

  async getAllOrders(): Promise<Order[]> {
    await simulateDelay();
    return getDB().orders;
  },

  async getDoctorSlots(doctorId: string): Promise<Slot[]> {
    await simulateDelay();
    // Dummy data for slots
    const slots: Slot[] = [];
    const today = new Date();
    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      slots.push({
        date: date.toISOString().split("T")[0],
        time: "10:00",
        status: "available",
      });
      slots.push({
        date: date.toISOString().split("T")[0],
        time: "11:00",
        status: "booked",
      });
      slots.push({
        date: date.toISOString().split("T")[0],
        time: "14:00",
        status: "available",
      });
    }
    return slots;
  },

  async getPatientHistory(patientId: string): Promise<HistoryItem[]> {
    await simulateDelay();
    const db = getDB();
    const appointments = db.appointments.filter(
      (a: Appointment) => a.patientId === patientId
    );
    return appointments.map((a: Appointment) => ({
      id: a.id,
      date: a.date,
      time: a.time,
      doctorName: a.doctorName,
      summary: `Appointment on ${a.date} - Status: ${a.status}`,
    }));
  },
};
