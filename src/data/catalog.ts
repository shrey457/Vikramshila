export interface Playlist {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  firstVideoId?: string;
  notesUrl?: string;
  durationHours?: number;
}

export interface Category {
  id: string;
  title: string;
  playlists: Playlist[];
}

export interface Subject {
  id: string;
  title: string;
  comingSoon?: boolean;
  categories: Category[];
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  comingSoon?: boolean;
  subjects: Subject[];
}

export const EXAMS: Exam[] = [
  {
    "id": "jee",
    "title": "JEE (Main + Advanced)",
    "description": "Joint Entrance Examination for engineering aspirants in India.",
    "subjects": [
      {
        "id": "physics",
        "title": "Physics",
        "categories": [
          {
            "id": "mechanics",
            "title": "Mechanics",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaev6ovGTwhfLLidWzCveoHZ",
                "title": "Mathematical Tools - IIT JEE Physics by Best Kota Faculty",
                "description": "Mohit Tyagi",
                "firstVideoId": "NAlLWcfQHrA",
                "notesUrl": "",
                "durationHours": 12.6
              },
              {
                "id": "PL_A4M5IAkMadyoou3Fl2jR0pG3X1Wi6xA",
                "title": "Rectilinear motion (Kinematics)",
                "description": "Mohit Tyagi",
                "firstVideoId": "CBvaO-uDvs8",
                "notesUrl": "https://drive.google.com/file/d/1aqp5ZVl8ZrH2gYcVslsfH76g7juDT6OD/view",
                "durationHours": 9.3
              },
              {
                "id": "PL_A4M5IAkMac_AeDfj1l85vp_93Dk_Agt",
                "title": "Projectile motion",
                "description": "Mohit Tyagi",
                "firstVideoId": "LuuBsJ0cdu8",
                "notesUrl": "https://drive.google.com/file/d/1aqp5ZVl8ZrH2gYcVslsfH76g7juDT6OD/view?usp=drive_link",
                "durationHours": 6.9
              },
              {
                "id": "PL_A4M5IAkMadzVrsTcZqRkeZ6SOko8pMd",
                "title": "Relative motion",
                "description": "Mohit Tyagi",
                "firstVideoId": "FQ37A9rf_cY",
                "notesUrl": "https://drive.google.com/file/d/1aqp5ZVl8ZrH2gYcVslsfH76g7juDT6OD/view?usp=drive_link",
                "durationHours": 8.9
              },
              {
                "id": "PL_A4M5IAkMadXu_0_nqUQAANlsPNxCM42",
                "title": "Newton's laws of motion",
                "description": "YouTube",
                "firstVideoId": "e_h61PMKi6s",
                "notesUrl": "https://drive.google.com/file/d/1XGTYCr5gmff8aTiPXo3I9-FIMPx7_pYz/view",
                "durationHours": 13.4
              },
              {
                "id": "PL_A4M5IAkMafEN4paY3nfD2U3GsXSu_6F",
                "title": "Friction",
                "description": "YouTube",
                "firstVideoId": "euR03xA3g2o",
                "notesUrl": "https://drive.google.com/file/d/1XGTYCr5gmff8aTiPXo3I9-FIMPx7_pYz/view",
                "durationHours": 6.4
              },
              {
                "id": "PL_A4M5IAkMaeMjUB_3Z26hU58Gsbwm4Ji",
                "title": "Circular motion",
                "description": "Mohit Tyagi",
                "firstVideoId": "fUgcbnkAewc",
                "notesUrl": "https://drive.google.com/file/d/1eZpZ1nbmEkQ1ynb3wzNWWw0y5dwaF8w7/view?usp=drive_link",
                "durationHours": 11.4
              },
              {
                "id": "PL_A4M5IAkMadTDfU4hJ23tdPqIwV-v6io",
                "title": "Work, Power and Energy (WPE)",
                "description": "YouTube",
                "firstVideoId": "whAErnheTQI",
                "notesUrl": "https://drive.google.com/file/d/15v-H3ARE-RqOq53T9XqM-WEONdnLEPuk/view?usp=drive_link",
                "durationHours": 12.7
              },
              {
                "id": "PL_A4M5IAkMad-bxE6Fu7wyp_wyUcctCmU",
                "title": "Centre of Mass - Class 11 - Playlist | JEE Mains & Advanced",
                "description": "YouTube",
                "firstVideoId": "YtwAOXtCSJs",
                "notesUrl": "https://drive.google.com/file/d/1JIkz-Q-ai-O4N9hWQhcQjbUonohYnu8o/view?usp=drive_link",
                "durationHours": 17
              },
              {
                "id": "PL_A4M5IAkMacVaetkKqlCBstwK7TdjOa9",
                "title": "Rotational dynamics | Rigid Body Dynamics | RBD",
                "description": "YouTube",
                "firstVideoId": "QeXxp0EoWIY",
                "notesUrl": "https://drive.google.com/file/d/1cTIpFX6OErW7tJdMw76TOCEWaiTZlNQO/view?usp=drive_link",
                "durationHours": 27.1
              }
            ]
          },
          {
            "id": "thermodynamics",
            "title": "Thermodynamics",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaegSCELKLq7FFLhYJdVIL87",
                "title": "Kinetic theory of gases| KTG",
                "description": "YouTube",
                "firstVideoId": "-CIvxHs5aIU",
                "notesUrl": "https://drive.google.com/file/d/1pm0VA1nVasqokBmRzQjsb5k7lo7YCGjf/view?usp=drive_link",
                "durationHours": 5
              },
              {
                "id": "PL_A4M5IAkMadOzxKmO5t223TkLNxCt2Vn",
                "title": "Thermodynamics - Class 11 | JEE Mains & Advanced",
                "description": "YouTube",
                "firstVideoId": "Rq5t4VQlmHk",
                "notesUrl": "https://drive.google.com/file/d/1iJukIEhFu0rP74-EiU6mEgj0sx9l1tmj/view?usp=drive_link",
                "durationHours": 7.8
              },
              {
                "id": "PLkC6TX8OQWIH2uKZ_mG_eQWn5DZ3shnGZ",
                "title": "thermal expansion| mohit tyagi",
                "description": "YouTube",
                "firstVideoId": "i43jeLbp5Tc",
                "notesUrl": "https://drive.google.com/file/d/1Lnn4mLqtK5PIz2Kv7GG1Wt90IOeFsINS/view?usp=drive_link",
                "durationHours": 6.2
              },
              {
                "id": "PL_A4M5IAkMadCqEDGWpPY-ScpPMZpVHqK",
                "title": "Heat transfer|",
                "description": "YouTube",
                "firstVideoId": "L-Cw_S_P7NA",
                "notesUrl": "https://drive.google.com/file/d/1JfwXyA6ANor-j2FvZWfdLyz5N_rEDLdO/view?usp=drive_link",
                "durationHours": 9.6
              }
            ]
          },
          {
            "id": "waves",
            "title": "Waves, Oscillations & Fluids",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaclEO9yS-dyifDyAxIOqmTa",
                "title": "Simple harmonic motion| Oscillatory motion| SHM",
                "description": "YouTube",
                "firstVideoId": "IXjhPmfPEDo",
                "notesUrl": "https://drive.google.com/file/d/1_gf4MF3wP31sNpSvgyaXGJXPmf9iNlIO/view?usp=drive_link",
                "durationHours": 15.9
              },
              {
                "id": "PL_A4M5IAkMafu-f7-CE7JXlzyi-l3FEfk",
                "title": "Wave on string| Physics| Class11",
                "description": "Mohit Tyagi",
                "firstVideoId": "I-XamepaGNE",
                "notesUrl": "https://drive.google.com/file/d/1dMEFAoXjS1gWAGETSOUMTizDas9rYXTM/view?usp=sharing",
                "durationHours": 14.1
              },
              {
                "id": "PL_A4M5IAkMac9yFGuvQIRmEDIdGaf-wRk",
                "title": "Sound waves| Waves| Physics| Class11",
                "description": "Mohit Tyagi",
                "firstVideoId": "Aqm9vjYFWgQ",
                "notesUrl": "https://www.scribd.com/document/749229679/Sound-Waves-Notes-ABJ-Sir",
                "durationHours": 17.5
              },
              {
                "id": "PL_A4M5IAkMac8lrmOeJ3yuiqPPNXxnh6Q",
                "title": "Wave optics| Light waves| Physics| Class 12",
                "description": "Mohit Tyagi",
                "firstVideoId": "oY3Iqz06Zh8",
                "notesUrl": "https://drive.google.com/file/d/1kRNLdHaMAa651wQ5lXQ69tcukaWQ9udn/view",
                "durationHours": 14.7
              },
              {
                "id": "PL_A4M5IAkMacuWACFhY1HSZAfZlwml0X4",
                "title": "Fluid mechanics| Physics| Class 11th",
                "description": "YouTube",
                "firstVideoId": "i7CPDh0i6u4",
                "notesUrl": "https://drive.google.com/file/d/15mdejWV3TPOEwvVTX71r6p6DtdTO5SYm/view",
                "durationHours": 12.8
              },
              {
                "id": "PLOo5vojAiF54Qp0nPQi-bgKqSMyLmu6m5",
                "title": "Viscosity, Surface Tension and Elasticity Abj sir",
                "description": "YouTube",
                "firstVideoId": "-7Fk3UXlQ4o",
                "notesUrl": "https://drive.google.com/file/d/15mdejWV3TPOEwvVTX71r6p6DtdTO5SYm/view",
                "durationHours": 10
              }
            ]
          },
          {
            "id": "electrodynamics",
            "title": "Electrodynamics",
            "playlists": [
              {
                "id": "PL_A4M5IAkMae_Hntw2myU3dHQ417zcxn6",
                "title": "Electrostatics Class 12 - Playlist | JEE Mains & Advanced",
                "description": "YouTube",
                "firstVideoId": "hbj6jmVmwMg",
                "notesUrl": "https://drive.google.com/file/d/1wxv1c1942BG9E9Bm7QbChnEEDKdUP7w-/view?usp=drive_link",
                "durationHours": 32.9
              },
              {
                "id": "PLzMBx3jQSsI2xAxxdBNsSAgw9VAGyYKI1",
                "title": "Conductors",
                "description": "YouTube",
                "firstVideoId": "vJ7P1xWNVJc",
                "notesUrl": "https://drive.google.com/drive/folders/1YgjkUhVUGacci_dYU3MX40ZMdmlhzG4I",
                "durationHours": 6.2
              },
              {
                "id": "PL_A4M5IAkMaeGEjLX2pJU-qqnPcyjpBiV",
                "title": "Gravitation Class 11 - Playlist | JEE Mains & Advanced",
                "description": "YouTube",
                "firstVideoId": "m0uC71rC9VY",
                "notesUrl": "https://drive.google.com/file/d/15MUnUui8qXSSVyKXpv3LoB-rIXaX--CR/view?usp=drive_link",
                "durationHours": 7.7
              },
              {
                "id": "PL_A4M5IAkMaf4jTvOb0KoK4jmcZKw386A",
                "title": "Capacitor Class 12 - Playlist | JEE Mains & Advanced",
                "description": "YouTube",
                "firstVideoId": "vae4QvVAxqw",
                "notesUrl": "https://drive.google.com/file/d/1wsZVp_IkK9AHsbsrOYEi882D7KgKmbyC/view?usp=drive_link",
                "durationHours": 14.9
              },
              {
                "id": "PL_A4M5IAkMafFQcF0bW3sccrtnGx0FXO2",
                "title": "Current Electricity Class 12 - Playlist | JEE Mains & Advanced",
                "description": "Mohit Tyagi",
                "firstVideoId": "5A9zUX_Um68",
                "notesUrl": "https://drive.google.com/file/d/1PL0kgiQhuHu9Rvamhu5OWpGRmQxt6Vhn/view?usp=sharing",
                "durationHours": 18.1
              },
              {
                "id": "PL_A4M5IAkMadhXJKhZnVuDeO_0UAaqIXB",
                "title": "Electromagnetic forces| EMF| Magnetism",
                "description": "YouTube",
                "firstVideoId": "IybYHjqKSeg",
                "notesUrl": "https://drive.google.com/file/d/174whQASeU1S8YUfA860y07EfpJfdOez-/view?usp=drive_link",
                "durationHours": 14.7
              },
              {
                "id": "PL_A4M5IAkMacf--9QU-ep-YmRHc3e2_6v",
                "title": "Magnetic effect of current| Magnetism",
                "description": "Mohit Tyagi",
                "firstVideoId": "GLwj8ufICQI",
                "notesUrl": "https://drive.google.com/file/d/174whQASeU1S8YUfA860y07EfpJfdOez-/view?usp=drive_link",
                "durationHours": 9.8
              },
              {
                "id": "PLzMBx3jQSsI0u2zYhgjIoW9C_PN0wzSID",
                "title": "Magnetism of matter",
                "description": "YouTube",
                "firstVideoId": "a2l6Nxhewbg",
                "notesUrl": "https://drive.google.com/file/d/1i_s-geCopJA3fo366tFfwblgi_roLJ20/view?usp=drive_link",
                "durationHours": 5
              },
              {
                "id": "PL_A4M5IAkMadVthpkQ-MUWN5ldV_BO8op",
                "title": "Electromagnetic Induction| EMI",
                "description": "YouTube",
                "firstVideoId": "z1h9OHfvppI",
                "notesUrl": "https://drive.google.com/file/d/1oVSTC6ishsPHFgGgUNa0yXJIcf7A5_bE/view?usp=drive_link",
                "durationHours": 21.5
              },
              {
                "id": "PL_A4M5IAkMafg7ZUZZpXS8mGSBP49fjl3",
                "title": "Alternating current| Class 12| Physics",
                "description": "YouTube",
                "firstVideoId": "FhsfZkvshs8",
                "notesUrl": "https://drive.google.com/file/d/1YBR5O_MU-ALE2fk1eFZeCQKWV6N80tUV/view?usp=drive_link",
                "durationHours": 7.6
              },
              {
                "id": "PLzMBx3jQSsI3YQ8rc9gTI-P0PVWE8MC2b",
                "title": "EM Waves",
                "description": "YouTube",
                "firstVideoId": "cu1wAP1ApJg",
                "notesUrl": "https://drive.google.com/file/d/1aCyP59AGfHTTIHhSn_i5WimF_VI2ByM7/view?usp=drive_link",
                "durationHours": 4.7
              }
            ]
          },
          {
            "id": "optics-modern-physics",
            "title": "Optics & Modern Physics",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaeXk9ukLRM-SS-b3e18SMwj",
                "title": "Geometrical Optics and Ray Optics-Physics Free Lectures for IIT-JEE Main and Advance",
                "description": "YouTube",
                "firstVideoId": "mffkVI7W-z8",
                "notesUrl": "https://drive.google.com/file/d/13cCgKrS3rKlwZGvtYgrIBw0cOCzDRrCa/view?usp=sharing",
                "durationHours": 28.7
              },
              {
                "id": "PL_A4M5IAkMadpiaxmDasoChFugiq6K53N",
                "title": "Semiconductors| Electronics| Electronic devices",
                "description": "Mohit Tyagi",
                "firstVideoId": "0LkWXIg_E6g",
                "notesUrl": "",
                "durationHours": 11
              },
              {
                "id": "PLzMBx3jQSsI2XHwX_DWh1Kop1Udis8muG",
                "title": "Communication System",
                "description": "YouTube",
                "firstVideoId": "Z8_iwVGcpjA",
                "notesUrl": "",
                "durationHours": 2.9
              },
              {
                "id": "PL_A4M5IAkMadYqzTASKdG_r2YQ2XP8-o9",
                "title": "Bohr's model| Atomic structure| Modern Physics-1",
                "description": "Mohit Tyagi",
                "firstVideoId": "gIqlZoHJPFY",
                "notesUrl": "https://drive.google.com/file/d/17bP9mTkKABAbNeNmrAmrERSA6WYee5F4/view?usp=drive_link",
                "durationHours": 9.8
              },
              {
                "id": "PL_A4M5IAkMafsz-lLF3hcCPa3ntZegP-s",
                "title": "Photoelectric Effect| Modern Physics-1",
                "description": "Mohit Tyagi",
                "firstVideoId": "B3v_Muo-SF0",
                "notesUrl": "https://drive.google.com/file/d/17XJkew5NlvEWveC88A0zWKUNnTMRmgh9/view?usp=drive_link",
                "durationHours": 8.2
              },
              {
                "id": "PLzMBx3jQSsI0owcTTezf2ViTZHbk5LrbR",
                "title": "X-Ray",
                "description": "YouTube",
                "firstVideoId": "CNwXWzVK0xY",
                "notesUrl": "https://drive.google.com/file/d/17Y3f6ifpvTiUdWDSCcBMpl7ugylsxi-d/view?usp=drive_link",
                "durationHours": 3.5
              },
              {
                "id": "PL_A4M5IAkMad1pjDKqz6DZuH32ynVQjqh",
                "title": "Nuclear Physics| Modern Physics-2| Physics| Class12",
                "description": "YouTube",
                "firstVideoId": "7BsAWMavP6Q",
                "notesUrl": "https://drive.google.com/file/d/17c-eV6KXascnemkqMGYgU2BZSckxnTKz/view?usp=drive_link",
                "durationHours": 12.9
              }
            ]
          }
        ]
      },
      {
        "id": "maths",
        "title": "Mathematics",
        "categories": [
          {
            "id": "Algebra",
            "title": "Algebra",
            "playlists": [
              {
                "id": "PL_A4M5IAkMafig81EHnu345hUAHXOhe46",
                "title": "Basic Mathematics-Inequalities",
                "description": "YouTube",
                "firstVideoId": "dJHWsbcjAsY",
                "notesUrl": "",
                "durationHours": 6.2
              },
              {
                "id": "PL_A4M5IAkMadF2rExT0C-TvtH2vn3dLGR",
                "title": "Logarithm",
                "description": "Mohit Tyagi",
                "firstVideoId": "DqGYK8MyHJs",
                "notesUrl": "",
                "durationHours": 3.8
              },
              {
                "id": "PL_A4M5IAkMaf5Ga3nQJe-gg-0zXG77YRB",
                "title": "IIT-JEE-Mathematics-Quadratic Equation And Expressions",
                "description": "YouTube",
                "firstVideoId": "IWiW-yBa12U",
                "notesUrl": "",
                "durationHours": 12.2
              },
              {
                "id": "PL_A4M5IAkMaeu--QWWngkEI10RKOXf8TF",
                "title": "Progression and Series",
                "description": "Mohit Tyagi",
                "firstVideoId": "fHwbzJzTIFQ",
                "notesUrl": "",
                "durationHours": 15
              },
              {
                "id": "PL_A4M5IAkMae1vVGOC3Ptr4qXYZOqXvJa",
                "title": "Permutation And Combination - IIT-JEE maths video lecture",
                "description": "Mohit Tyagi",
                "firstVideoId": "x12yyaBeBsQ",
                "notesUrl": "",
                "durationHours": 11.3
              },
              {
                "id": "PL_A4M5IAkMacSgRRlEkUB9v-gE1yxw_rG",
                "title": "Binomial Theorem",
                "description": "YouTube",
                "firstVideoId": "ZIBGu03lbgI",
                "notesUrl": "",
                "durationHours": 15.1
              },
              {
                "id": "PL_A4M5IAkMaeLzehBWWVD_EZL7EuaVP-X",
                "title": "Complex Number - IIT JEE Mains and Advanced Lecture Series",
                "description": "Mohit Tyagi",
                "firstVideoId": "gDwJK2w5NYc",
                "notesUrl": "",
                "durationHours": 11.2
              },
              {
                "id": "PL_A4M5IAkMaex9aIhynPtk3ZO-xO_G2kJ",
                "title": "Determinants-IIT JEE mains and advanced maths videos",
                "description": "Mohit Tyagi",
                "firstVideoId": "FvVkiw1bqvE",
                "notesUrl": "",
                "durationHours": 4.6
              },
              {
                "id": "PL_A4M5IAkMafsNaawDfrQl6EhgdEiWVD6",
                "title": "Matrices - IIT JEE maths videos for mains and advanced",
                "description": "YouTube",
                "firstVideoId": "8XOF3ePoJdI",
                "notesUrl": "",
                "durationHours": 6.4
              },
              {
                "id": "PL_A4M5IAkMaf-WePkSulK_zt0yfQUrZgE",
                "title": "Probability -IIT JEE MAINS AND ADVANCED",
                "description": "Mohit Tyagi",
                "firstVideoId": "azbdeCn3-HA",
                "notesUrl": "",
                "durationHours": 6.6
              },
              {
                "id": "PL_A4M5IAkMacrV8SEYwiGbrl6grKEISNc",
                "title": "Set And Relations-IIT JEE Mains and Advanced",
                "description": "Mohit Tyagi",
                "firstVideoId": "_ZS_GQTl4I4",
                "notesUrl": "",
                "durationHours": 3.2
              }
            ]
          },
          {
            "id": "trigonometry",
            "title": "Trigonometry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMafhPkzpa16mbUDqD8d7bBhL",
                "title": "Trigonometry-1-Ratio and Identities - IIT JEE",
                "description": "YouTube",
                "firstVideoId": "KDWig4NFbM4",
                "notesUrl": "",
                "durationHours": 12.9
              },
              {
                "id": "PL_A4M5IAkMafsM4VwfCbZ8Oa4i_96R09n",
                "title": "Trigonometric Equation",
                "description": "YouTube",
                "firstVideoId": "kfqRuJ8imQ4",
                "notesUrl": "",
                "durationHours": 2.8
              },
              {
                "id": "PL_A4M5IAkMaerL1K-p5sRRdzjNrqn72Rg",
                "title": "Solution/Properties of Triangle-trigonometry part-3",
                "description": "Mohit Tyagi",
                "firstVideoId": "7seemsdE7Ok",
                "notesUrl": "",
                "durationHours": 4.4
              },
              {
                "id": "PL_A4M5IAkMacqcUtkJPTPXSrvNm_5NK-v",
                "title": "Inverse Trigonometric Functions - Online IIT JEE",
                "description": "YouTube",
                "firstVideoId": "LvSUv9pw2tQ",
                "notesUrl": "",
                "durationHours": 3.7
              }
            ]
          },
          {
            "id": "coordinate-geometry",
            "title": "Coordinate Geometry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaf3M7rSq9M4NmLACdYuCQ_7",
                "title": "Straight Lines -IIT JEE Maths video Lectures",
                "description": "YouTube",
                "firstVideoId": "ftNV4HlSvz8",
                "notesUrl": "",
                "durationHours": 14.2
              },
              {
                "id": "PL_A4M5IAkMadiR6WFaUTQegpdKUJRD90D",
                "title": "CIRCLES - IIT JEE Mains and Advanced online lectures",
                "description": "YouTube",
                "firstVideoId": "C-UwMShISIo",
                "notesUrl": "",
                "durationHours": 12.4
              },
              {
                "id": "PL_A4M5IAkMaeT3qAAgcvUXiKnM044FO44",
                "title": "Parabola - IIT JEE online video lectures",
                "description": "YouTube",
                "firstVideoId": "3Pjws0flheg",
                "notesUrl": "",
                "durationHours": 6.3
              },
              {
                "id": "PL_A4M5IAkMae6_gCoLFltXl3bmtZmOvjQ",
                "title": "ELLIPSE-Conic Section - IIT JEE",
                "description": "Mohit Tyagi",
                "firstVideoId": "ZrEJsDIN1ac",
                "notesUrl": "",
                "durationHours": 4.5
              },
              {
                "id": "PL_A4M5IAkMaeaLAU22ViTSvk3T7AWxnT_",
                "title": "Hyperbola IIT JEE Mains and Advanced",
                "description": "Mohit Tyagi",
                "firstVideoId": "eo1bpnRtaPA",
                "notesUrl": "",
                "durationHours": 3.5
              }
            ]
          },
          {
            "id": "calculus",
            "title": "Calculus",
            "playlists": [
              {
                "id": "PL_A4M5IAkMad5zB0Dh6gUw1eYK8dN7hP7",
                "title": "IIT JEE-Mathematics-Function",
                "description": "YouTube",
                "firstVideoId": "9-u0G4neDeE",
                "notesUrl": "",
                "durationHours": 19.1
              },
              {
                "id": "PL_A4M5IAkMaexM2nxZt512ESPt83EshJq",
                "title": "IIT-JEE-Mathematics-Limits",
                "description": "YouTube",
                "firstVideoId": "8acUwVI1xRs",
                "notesUrl": "",
                "durationHours": 16.8
              },
              {
                "id": "PL_A4M5IAkMads1bsxLYBoJOLA3bWsY7mK",
                "title": "IIT JEE MATHEMATICS-CONTINUITY",
                "description": "Mohit Tyagi",
                "firstVideoId": "QFc0VL51OPs",
                "notesUrl": "",
                "durationHours": 8.2
              },
              {
                "id": "PL_A4M5IAkMafj2vfy6rQHtTzgA_TnJsZ_",
                "title": "iit jee maths lectures on differentiability",
                "description": "Mohit Tyagi",
                "firstVideoId": "6VPZgdoMXL8",
                "notesUrl": "",
                "durationHours": 7.4
              },
              {
                "id": "PL_A4M5IAkMaeewzwCJPpL65y1HV0VAiC4",
                "title": "Differentiation-JEE Mains and JEE Advanced",
                "description": "YouTube",
                "firstVideoId": "p7JtEu192C4",
                "notesUrl": "",
                "durationHours": 10.1
              },
              {
                "id": "PL_A4M5IAkMacK_BU3vfAcCOuOJtQOHNfI",
                "title": "Application of derivatives",
                "description": "YouTube",
                "firstVideoId": "KFXO-OSypAY",
                "notesUrl": "",
                "durationHours": 17
              },
              {
                "id": "PL_A4M5IAkMacK7OyqPwHe0rvG4KqxFIum",
                "title": "IIT JEE Maths-Indefinite Integration",
                "description": "Mohit Tyagi",
                "firstVideoId": "pA25tmF1Q64",
                "notesUrl": "",
                "durationHours": 14.4
              },
              {
                "id": "PL_A4M5IAkMafGD8xJhm9IioyF_norREYN",
                "title": "Definite Integration",
                "description": "YouTube",
                "firstVideoId": "QZan-qdQ5Mg",
                "notesUrl": "",
                "durationHours": 14.7
              },
              {
                "id": "PL_A4M5IAkMaf8TqINqRXRlWeuFgl6fBgf",
                "title": "Area Under The Curves - IIT JEE MAINS AND ADVANCED ONLINE FREE VIDEO LECTURES",
                "description": "YouTube",
                "firstVideoId": "q_CLnT-BeJQ",
                "notesUrl": "",
                "durationHours": 1.6
              },
              {
                "id": "PL_A4M5IAkMaeukUFW7G-KjoL-K2T3B3Mg",
                "title": "Differential Equation - IIT JEE Mains and advanced , Maths",
                "description": "YouTube",
                "firstVideoId": "0fval7nLh2Q",
                "notesUrl": "",
                "durationHours": 3.5
              }
            ]
          },
          {
            "id": "vector-3d",
            "title": "Vector & 3D Geometry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMafmea0RnicbuLD6Ly2EIr0X",
                "title": "VECTOR AND THREE DIMENSIONAL GEOMETRY - IIT JEE FREE ONLINE VIDEO LECTURES",
                "description": "YouTube",
                "firstVideoId": "5hU6aPjswjM",
                "notesUrl": "",
                "durationHours": 9.4
              }
            ]
          },
          {
            "id": "statistics",
            "title": "Statistics",
            "playlists": [
              {
                "id": "PL_A4M5IAkMadco0ISV4gL7BEkzs7ki6lm",
                "title": "Statistics -IIT JEE Mains and CBSE,NCERT",
                "description": "by Mohit Tyagi",
                "firstVideoId": "dur7Pqe-W4M",
                "notesUrl": "",
                "durationHours": 3.2
              },
              {
                "id": "PL_A4M5IAkMacsfE8rJJu5YRDrW19YbbAx",
                "title": "Mathematical Reasoning_IIT JEE Mains-2019",
                "description": "YouTube",
                "firstVideoId": "XkGnZC2uq5Y",
                "notesUrl": "",
                "durationHours": 1.7
              }
            ]
          }
        ]
      },
      {
        "id": "chemistry",
        "title": "Chemistry",
        "categories": [
          {
            "id": "physical-chemistry",
            "title": "Physical Chemistry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMaccW6F0AgKT-mmrlAQksYCu",
                "title": "Mole Concept-Best Free Chemistry Videos by Famous Kota Faculty Alok Sir(ALK Sir)",
                "description": "YouTube",
                "firstVideoId": "EYma-QE9y4g",
                "notesUrl": "",
                "durationHours": 5.8
              },
              {
                "id": "PL_A4M5IAkMafCoVdcacbzrXlRy76fOTwJ",
                "title": "CHEMISTRY-ATOMIC STRUCTURE",
                "description": "Mohit Tyagi",
                "firstVideoId": "Eto_2_VKJRI",
                "notesUrl": "",
                "durationHours": 14.2
              },
              {
                "id": "PL_A4M5IAkMaf71_7enQvAZ41ZdIKAFxf5",
                "title": "CHEMISTRY-GASEOUS STATE",
                "description": "Mohit Tyagi",
                "firstVideoId": "Dq9cSRjj2UY",
                "notesUrl": "",
                "durationHours": 10.6
              },
              {
                "id": "PL_A4M5IAkMaedwEboOyFHzyLrpVALNl_2",
                "title": "CHEMISTRY-CHEMICAL EQUIIBRIUM",
                "description": "YouTube",
                "firstVideoId": "wJdPn_IHqbE",
                "notesUrl": "",
                "durationHours": 4.9
              },
              {
                "id": "PL_A4M5IAkMadJjUIVhfb3yy8k2OgmmvYK",
                "title": "CHEMISTRY-IONIC EQUILIBRIUM",
                "description": "YouTube",
                "firstVideoId": "-lTgj8Hpgro",
                "notesUrl": "",
                "durationHours": 11.5
              },
              {
                "id": "PL_A4M5IAkMaeRvDnG59F_78rB1xnVGll9",
                "title": "CHEMISTRY-THERMODYNAMICS",
                "description": "YouTube",
                "firstVideoId": "V2A5Gf0Fw-Y",
                "notesUrl": "",
                "durationHours": 10.3
              },
              {
                "id": "PL_A4M5IAkMaeghI_80Pllo-oJ_CfWSy59",
                "title": "CHEMISTRY THERMOCHEMISTRY",
                "description": "Mohit Tyagi",
                "firstVideoId": "MW2gO5ChD60",
                "notesUrl": "",
                "durationHours": 3.7
              },
              {
                "id": "PL_A4M5IAkMacYFXvzpLSoIlg0E0VZS0SJ",
                "title": "CHEMISTRY-REDOX REACTION  AND EQUIVALENT CONCEPT",
                "description": "YouTube",
                "firstVideoId": "2bI4Ktd4SOM",
                "notesUrl": "",
                "durationHours": 7
              },
              {
                "id": "PL_A4M5IAkMaeFN4bIxWXLr-6FTbZqZNeO",
                "title": "CHEMISTRY-LIQUID SOLUTION",
                "description": "YouTube",
                "firstVideoId": "O811EwuwDLk",
                "notesUrl": "",
                "durationHours": 7.3
              },
              {
                "id": "PL_A4M5IAkMaeKHTVfY4er9dviHKS3gUzy",
                "title": "CHEMISTRY-ELECTROCHEMISTRY",
                "description": "YouTube",
                "firstVideoId": "9ujVxFD2eV4",
                "notesUrl": "",
                "durationHours": 12.9
              },
              {
                "id": "PL_A4M5IAkMacfcfyAANNIQOuDqHUI5weL",
                "title": "CHEMISTRY-SOLID STATE",
                "description": "Mohit Tyagi",
                "firstVideoId": "yTWCpVDZqmA",
                "notesUrl": "",
                "durationHours": 8.4
              },
              {
                "id": "PL_A4M5IAkMadkjXXk9EiOUrn1lGbBico_",
                "title": "CHEMISTRY-CHEMICAL KINETICS",
                "description": "YouTube",
                "firstVideoId": "vxdikMNTyU8",
                "notesUrl": "",
                "durationHours": 9.6
              },
              {
                "id": "PL_A4M5IAkMadFwfHLDsGFGynlaFhM7FJP",
                "title": "CHEMISTRY-NUCLEAR CHEMISTRY",
                "description": "Mohit Tyagi",
                "firstVideoId": "NtB9DJ-OIFw",
                "notesUrl": "",
                "durationHours": 3.3
              },
              {
                "id": "PL_A4M5IAkMacJHCXkUt-73k--709WPvVs",
                "title": "SURFACE CHEMISTRY",
                "description": "Mohit Tyagi",
                "firstVideoId": "cmcHXZfYSzw",
                "notesUrl": "",
                "durationHours": 5.5
              }
            ]
          },
          {
            "id": "inorganic-chemistry",
            "title": "Inorganic Chemistry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMafTWeOy5tK5ZsfjY8BpuxS9",
                "title": "CHEMISTRY-PERIODIC TABLE",
                "description": "YouTube",
                "firstVideoId": "tZMMfpu0GvQ",
                "notesUrl": "",
                "durationHours": 7.2
              },
              {
                "id": "PL_A4M5IAkMae9ET3gaJB3jMt6DNT5h4Bo",
                "title": "CHEMISTRY-CHEMICAL BONDING",
                "description": "YouTube",
                "firstVideoId": "GjXiTpuT9Tw",
                "notesUrl": "",
                "durationHours": 23.9
              },
              {
                "id": "PL_A4M5IAkMadVClFbenvxsPq7g62AMcCq",
                "title": "CHEMISTRY-GIC",
                "description": "YouTube",
                "firstVideoId": "mlQUxCtlgYg",
                "notesUrl": "",
                "durationHours": 4
              },
              {
                "id": "PL_A4M5IAkMafrSGEfB92LgHNHcJD02O29",
                "title": "HYDROGEN",
                "description": "YouTube",
                "firstVideoId": "bvEisHctBvs",
                "notesUrl": "",
                "durationHours": 2.1
              },
              {
                "id": "PL_A4M5IAkMadIk5zPjnR2XgZi2n_7_Qwo",
                "title": "s BLOCK ELEMENTS",
                "description": "Mohit Tyagi",
                "firstVideoId": "30HJ13x-ikA",
                "notesUrl": "",
                "durationHours": 4.7
              },
              {
                "id": "PL_A4M5IAkMad_XS2fNetEPTFguJBVrXwd",
                "title": "THE BORON AND CARBON FAMILY",
                "description": "Mohit Tyagi",
                "firstVideoId": "_EhuEsY-I4o",
                "notesUrl": "",
                "durationHours": 5.8
              },
              {
                "id": "PL_A4M5IAkMadgDwH13M1jouR_8PEo24QG",
                "title": "p BLOCK(N &O family)",
                "description": "YouTube",
                "firstVideoId": "s4jSys75DfA",
                "notesUrl": "",
                "durationHours": 7.4
              },
              {
                "id": "PL_A4M5IAkMacBob5iqWgldry3gKHEUipf",
                "title": "p BLOCK(GROUP17,18)",
                "description": "YouTube",
                "firstVideoId": "N2ybdj04ocI",
                "notesUrl": "",
                "durationHours": 3.1
              },
              {
                "id": "PL_A4M5IAkMacxIWVbn6uUj1kTpdYo9nOa",
                "title": "THE d AND f BLOCK ELEMENTS",
                "description": "YouTube",
                "firstVideoId": "l7AMUPeERJE",
                "notesUrl": "",
                "durationHours": 6.3
              },
              {
                "id": "PL_A4M5IAkMac47LLQFY_RA4IHR4CUJl5I",
                "title": "CHEMISTRY-COORDINATION COMPOUNDS",
                "description": "YouTube",
                "firstVideoId": "toVqLHQ4t0w",
                "notesUrl": "",
                "durationHours": 13.1
              },
              {
                "id": "PL_A4M5IAkMafI3Li4aCyQSa-HX6WMUlak",
                "title": "CHEMISTRY-METALLURGY",
                "description": "Mohit Tyagi",
                "firstVideoId": "Wuo2JNtuO20",
                "notesUrl": "",
                "durationHours": 7.5
              },
              {
                "id": "PL_A4M5IAkMacB98GRxBk6Fs96_WwbyQdS",
                "title": "CHEMISTRY-QUALITATIVE ANALYSIS",
                "description": "YouTube",
                "firstVideoId": "0QXlDP5RQ_4",
                "notesUrl": "",
                "durationHours": 8.2
              },
              {
                "id": "PL_A4M5IAkMaeB0QwGTmtO7A4afsbxgn8D",
                "title": "ENVIRONMENTAL CHEMISTRY",
                "description": "YouTube",
                "firstVideoId": "0GfFxjr2Tkw",
                "notesUrl": "",
                "durationHours": 2.5
              }
            ]
          },
          {
            "id": "organic-chemistry",
            "title": "Organic Chemistry",
            "playlists": [
              {
                "id": "PL_A4M5IAkMacJANxeuM-FvHD0VvWK-qo8",
                "title": "IUPAC Nomenclature- Organic Chemistry Best Free Online videos for IIT-JEE Main/Advance/NEET by Neeraj Saini (NS Sir)",
                "description": "YouTube",
                "firstVideoId": "nxUoDJf1q8I",
                "notesUrl": "",
                "durationHours": 12.3
              },
              {
                "id": "PL_A4M5IAkMac-tIcsX-GmJB6Jfv5wjVTp",
                "title": "STRUCTURAL ISOMERISM",
                "description": "Mohit Tyagi",
                "firstVideoId": "1WSYB9lNSFk",
                "notesUrl": "",
                "durationHours": 3
              },
              {
                "id": "PL_A4M5IAkMaf4gciHVigwW3oXX7Oa8lOd",
                "title": "GENERAL ORGANIC CHEMISTRY-1 (GOC-1)",
                "description": "YouTube",
                "firstVideoId": "gieTpXNIAVQ",
                "notesUrl": "",
                "durationHours": 12.9
              },
              {
                "id": "PL_A4M5IAkMafc2p-SO0X7dPJGHp7kqO22",
                "title": "GENERAL ORGANIC CHEMISTRY-2",
                "description": "YouTube",
                "firstVideoId": "6lGKqHwqkFo",
                "notesUrl": "",
                "durationHours": 11.3
              },
              {
                "id": "PL_A4M5IAkMadwg0cUeLZORu6n-bVjVBBd",
                "title": "STRUCTURAL IDENTIFICATION",
                "description": "Mohit Tyagi",
                "firstVideoId": "XYRWTnedxeY",
                "notesUrl": "",
                "durationHours": 9.3
              },
              {
                "id": "PL_A4M5IAkMaeL-Bo1AoVf8C6P1SuhNyyC",
                "title": "stereoisomerism",
                "description": "YouTube",
                "firstVideoId": "EA0Ea8Sgryo",
                "notesUrl": "",
                "durationHours": 21.7
              },
              {
                "id": "PL_A4M5IAkMaextKWMgtkp2liGnkRuL2FO",
                "title": "ORGANIC REACTION MECHANISM-1",
                "description": "YouTube",
                "firstVideoId": "andtLWzMFRQ",
                "notesUrl": "",
                "durationHours": 13.7
              },
              {
                "id": "PL_A4M5IAkMacAn57fO31MAFV0S0AU6iCi",
                "title": "ORGANIC REACTION MECHANISM-2",
                "description": "YouTube",
                "firstVideoId": "nwGBLvgELU4",
                "notesUrl": "",
                "durationHours": 17.1
              },
              {
                "id": "PL_A4M5IAkMae4Xd0YMGWEOLH0L6VgSuX5",
                "title": "REDUCTION, OXIDATION & HYDROLYSIS",
                "description": "YouTube",
                "firstVideoId": "5e5tlcwhGts",
                "notesUrl": "",
                "durationHours": 10.6
              },
              {
                "id": "PL_A4M5IAkMafuBktuLJWiMbqqqONuY6Ti",
                "title": "ORM-4 (ORGANIC REACTION MECHNISM-4)",
                "description": "YouTube",
                "firstVideoId": "7xHCNQbpX1w",
                "notesUrl": "",
                "durationHours": 9
              },
              {
                "id": "PL_A4M5IAkMafcoPui8OSj7I1NcanYLOZG",
                "title": "AROMATIC COMPOUNDS",
                "description": "Mohit Tyagi",
                "firstVideoId": "Ixe0swwcca0",
                "notesUrl": "",
                "durationHours": 12.8
              },
              {
                "id": "PL_A4M5IAkMaf1p-a4Sr47inlPd6HHDb60",
                "title": "CARBONYL COMPOUNDS",
                "description": "YouTube",
                "firstVideoId": "MgLn6P-O3Mw",
                "notesUrl": "",
                "durationHours": 13.6
              },
              {
                "id": "PL_A4M5IAkMafYSOfKgyE8Wl_uWzR2M_FU",
                "title": "CARBOXYLIC ACID AND THEIR DERIVATIVES",
                "description": "YouTube",
                "firstVideoId": "6YPmuAgDYTU",
                "notesUrl": "",
                "durationHours": 2.3
              },
              {
                "id": "PL_A4M5IAkMafkw_Mr6VzCzK2RQZindA3H",
                "title": "AMINES",
                "description": "YouTube",
                "firstVideoId": "nLMzg1yvqcA",
                "notesUrl": "",
                "durationHours": 2.7
              },
              {
                "id": "PL_A4M5IAkMae9BWZoNV9PZSGhv7uSIgvH",
                "title": "BIOMOLECULES",
                "description": "YouTube",
                "firstVideoId": "Iw3CIYVKLWw",
                "notesUrl": "",
                "durationHours": 10.6
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "neet",
    "title": "NEET",
    "description": "National Eligibility cum Entrance Test for medical aspirants.",
    "subjects": [
      {
        "id": "physics",
        "title": "Physics",
        "categories": []
      },
      {
        "id": "chemistry",
        "title": "Chemistry",
        "categories": []
      },
      {
        "id": "biology",
        "title": "Biology",
        "categories": []
      }
    ]
  },
  {
    "id": "cat",
    "title": "CAT / MBA",
    "description": "Common Admission Test for MBA aspirants.",
    "comingSoon": true,
    "subjects": [
      {
        "id": "quants",
        "title": "Quantitative Aptitude",
        "comingSoon": true,
        "categories": [
          {
            "id": "vedic-maths",
            "title": "Vedic Mathematics",
            "playlists": [
              {
                "id": "PLVLoWQFkZbhVeoqYRKydLyXanZQdQXjCv",
                "title": "Vedic Maths Complete Course By Disha Ma'am | Fast Calculation Tricks | All Topics | For All Classes",
                "description": "YouTube",
                "firstVideoId": "uoj2wGXYvDk",
                "durationHours": 8.1
              }
            ]
          }
        ]
      },
      {
        "id": "varc",
        "title": "Verbal Ability & RC",
        "categories": []
      },
      {
        "id": "dilr",
        "title": "Data Interpretation & LR",
        "categories": []
      }
    ]
  },
  {
    "id": "upsc",
    "title": "UPSC / Civil Services",
    "description": "Union Public Service Commission examinations.",
    "subjects": [
      {
        "id": "gs1",
        "title": "General Studies I",
        "categories": []
      },
      {
        "id": "gs2",
        "title": "General Studies II (Polity)",
        "categories": []
      },
      {
        "id": "gs3",
        "title": "General Studies III (Economy)",
        "categories": []
      },
      {
        "id": "gs4",
        "title": "Ethics",
        "categories": []
      }
    ]
  },
  {
    "id": "gate",
    "title": "GATE",
    "description": "Graduate Aptitude Test in Engineering.",
    "subjects": [
      {
        "id": "cse",
        "title": "Computer Science",
        "categories": []
      },
      {
        "id": "ece",
        "title": "Electronics & Communication",
        "categories": []
      },
      {
        "id": "mech",
        "title": "Mechanical Engineering",
        "categories": []
      },
      {
        "id": "civil",
        "title": "Civil Engineering",
        "categories": []
      }
    ]
  },
  {
    "id": "boards",
    "title": "Class 11 / 12 Boards",
    "description": "CBSE and State Board preparation.",
    "subjects": [
      {
        "id": "physics",
        "title": "Physics",
        "categories": []
      },
      {
        "id": "chemistry",
        "title": "Chemistry",
        "categories": []
      },
      {
        "id": "maths",
        "title": "Mathematics",
        "comingSoon": true,
        "categories": []
      },
      {
        "id": "biology",
        "title": "Biology",
        "categories": []
      },
      {
        "id": "english",
        "title": "English",
        "categories": []
      }
    ]
  }
];
