export interface StaffMember {
  name: string;
  position: string;
  subject?: string;
  departmentHead?: string;
  classTeacherFor?: string;
  categories: string[];
  image?: string;
  imgPosition?: string;
  supportOrder?: number;
}

export const staffData: StaffMember[] = [
  {
    "name": "Mr L.G. Mavuma",
    "position": "Principal",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "mavuma.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms N.O. Lefora",
    "position": "Head of Department",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "lefora.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr P.M. Mlamleli",
    "position": "Deputy Principal",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "mlamleli.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr S.D. Manjeya",
    "position": "Head of Department",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "manjeya.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs N. Wambi",
    "position": "Deputy Principal",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "wambi.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr L. Ntlou",
    "position": "Head of Department",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "ntlou.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs N.P. Pakkies",
    "position": "Head of Department",
    "categories": [
      "Management",
      "Subject Teachers"
    ],
    "image": "pakkies.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms M. Morai",
    "position": "Head of Department",
    "categories": [
      "Management",
      "Subject Teachers"
    ]
  },
  {
    "name": "Mrs N. Ngcobo",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "8A",
    "image": "ngcobo.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr M. Makae",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "8B",
    "image": "makae.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs N.C. Molefe",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "8C",
    "image": "molefe.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr A.M. Nondabula",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "8D",
    "image": "nondabula.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs N.R. Mehlomakulu",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "9A",
    "image": "mehlomakulu.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr M.A. Magadla",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "9B",
    "image": "magadla.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs L.C. Giyose",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "9C",
    "image": "giyose.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr A.K. Nodada",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10A2",
    "image": "nodada.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms A. Sonjeke",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10A1"
  },
  {
    "name": "Mr T. Menyelwa",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10B"
  },
  {
    "name": "Mr W. Busika",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10C1"
  },
  {
    "name": "Ms A. Mpohlo",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10C2"
  },
  {
    "name": "Ms E.F. Mlengane",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "10D",
    "image": "mlengane.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr N. Mgedezi",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11A2",
    "image": "mgedezi.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms B.S.N. Mkhize",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11A1"
  },
  {
    "name": "Ms M.M. Tsuputse",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11B"
  },
  {
    "name": "Mrs B. Ntswabu",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11C1",
    "image": "ntswabu.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms M. Mabusetsa",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11C2",
    "image": "mabusetsa.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms R. Maumo",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "11D",
    "image": "maumo.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms A.N. Mbobo",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12A3"
  },
  {
    "name": "Ms N. Mlumbi",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12A1"
  },
  {
    "name": "Ms N.E. Molefe",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12A2",
    "image": "molefe.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs B. Majikijela",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12B",
    "image": "majikijela-bomikazi.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms N. Ndabokutya",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12C2"
  },
  {
    "name": "Ms U. Spambo",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12C1"
  },
  {
    "name": "Mr T. Majikijela",
    "position": "Class Teacher",
    "categories": [
      "Class Teachers",
      "Subject Teachers"
    ],
    "classTeacherFor": "12D",
    "image": "majikijela-thandinkosi.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr A.V. Magudu",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "magudu.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr B. Nyondlo",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "nyondlo.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr K.J. Sethathi",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "sethathi.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr T. Ned",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Mr X. Dontsa",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "dontsa.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms A.N. Mvinjelwa",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Ms B. Sempu",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "sempu.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mrs G. Jozi",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Mrs G.L. Siyotula",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Ms N. Mdleleni",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ],
    "image": "mdleleni.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms N.E. Valashiya",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Ms S. Sicwebu",
    "position": "Educator",
    "categories": [
      "Subject Teachers"
    ]
  },
  {
    "name": "Ms M. Lepita",
    "position": "Admin Clerk",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 1,
    "image": "lepita.png",
    "imgPosition": "center center"
  },
  {
    "name": "Ms O. Gonxo",
    "position": "Admin Clerk",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 1
  },
  {
    "name": "Mr B. Mabingisa",
    "position": "Cleaner",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 2
  },
  {
    "name": "Mr M. Tholo",
    "position": "Cleaner",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 2
  },
  {
    "name": "Ms N.E. Sibizo",
    "position": "Cleaner",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 2
  },
  {
    "name": "Ms T. Sicwebu",
    "position": "Cleaner",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 2
  },
  {
    "name": "Mr L.S. Mdletye",
    "position": "Meal Server",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 3
  },
  {
    "name": "Ms A. Mthi",
    "position": "Meal Server",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 3
  },
  {
    "name": "Ms L. Mohlomi",
    "position": "Meal Server",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 3
  },
  {
    "name": "Ms M.B. Nqabeni",
    "position": "Meal Server",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 3
  },
  {
    "name": "Ms T. Lairi",
    "position": "Meal Server",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 3
  },
  {
    "name": "Ms R. Thelejane",
    "position": "Scholar Transport Monitor",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 4
  },
  {
    "name": "Mr T.S. Msolo",
    "position": "Security",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 5
  },
  {
    "name": "Ms T. Sibizo",
    "position": "LSA",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 6,
    "image": "sibizo-tholakele.png",
    "imgPosition": "center center"
  },
  {
    "name": "Mr K.M. Heisi",
    "position": "Scholar Transport Monitor",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 4
  },
  {
    "name": "Ms N. Dlaza",
    "position": "Support Staff",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 7
  },
  {
    "name": "Ms T. Mini",
    "position": "Support Staff",
    "categories": [
      "Support Staff"
    ],
    "supportOrder": 7
  }
];
