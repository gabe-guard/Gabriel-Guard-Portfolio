import type React from "react";

import downpourCover from "@/assets/cad-covers/downpour.webp";
import drizzleCover from "@/assets/cad-covers/drizzle.webp";
import deadlockCover from "@/assets/cad-covers/deadlock.webp";
import flatlineCover from "@/assets/cad-covers/flatline.webp";
import valorChallengeCover from "@/assets/cad-covers/valor-cad-challenge.webp";
import smartGardenCover from "@/assets/cad-covers/smart-garden.webp";
import pedalBoxCover from "@/assets/cad-covers/pedal-box.webp";
import pedalBoxAssembly from "@/assets/pedal-box-assembly.png";
import pedalBoxCad from "@/assets/pedal-box-cad.png";
import pedalBoxCarbonFiber from "@/assets/pedal-box-carbon-fiber.png";
import pedalBoxTopology from "@/assets/pedal-box-topology.png";
import pedalBoxBaseDrawing from "@/assets/pedal-box-base-drawing.png";
import pedalBoxField from "@/assets/models/pedal-box-wireframe.glb.asset.json";
import uroFlowRigField from "@/assets/models/uro-flow-rig-wireframe.glb.asset.json";
import uroFlowRigCover from "@/assets/cad-covers/uro-flow-rig.webp";
import uroFlowRigAssembly from "@/assets/uro-flow-rig-assembly.png";
import uroFlowRigPivot from "@/assets/uro-flow-rig-pivot.png";
import uroFlowRigDrive from "@/assets/uro-flow-rig-drive.png";
import vccField from "@/assets/models/valor-cad-challenge-wireframe.glb.asset.json";
import dpcad from "@/assets/downpourcad.png";
import dpwireframe from "@/assets/downpourwireframe.png";
import dp1 from "@/assets/dp1.jpg";
import dp2 from "@/assets/dp2.jpg";
import dp3 from "@/assets/dp3.jpg";
import dp4 from "@/assets/dp4.jpg";
import dl1 from "@/assets/dl_1.jpeg";
import dl2 from "@/assets/dl_2.jpeg";
import dl3 from "@/assets/dl_3.jpeg";

import dp_fullwire from "@/assets/dp_fullwire.png";
import dp_isowire from "@/assets/dp_isowire.png";
import dp_cnc2 from "@/assets/dp_cnc2.jpg";
import dp_parts from "@/assets/dp_parts.png";
import drParts1 from "@/assets/dr_parts1.jpeg";
import drParts2 from "@/assets/dr_parts2.jpeg";
import drParts3 from "@/assets/dr_parts3.jpeg";

import drRobot from "@/assets/dr_robot.png";
import drShooter from "@/assets/dr_shooter.png";
import dlRobot from "@/assets/dl_robot.png";
import dlClimber from "@/assets/dl_climber.png";
import flRobot from "@/assets/fl_robot.png";
import flShooter from "@/assets/fl_shooter.png";

import vccStackUp from "@/assets/VCC 2025 STACK UP.pdf";

import flat1 from "@/assets/flat1.png";
import flat2 from "@/assets/flat2.png";
import flat3 from "@/assets/flat3.png";
import flat5 from "@/assets/flat5.jpg";
import flat6 from "@/assets/flat6.jpg";

import vid1 from "@/assets/vid1.mp4";
import vid2 from "@/assets/vid2.mp4";
import vid3 from "@/assets/vid_3.mp4";
import vid4 from "@/assets/vid_4.mp4";

import su1 from "@/assets/su1.png";
import su2 from "@/assets/su2.png";
import su3 from "@/assets/su3.png";
import su4 from "@/assets/su4.png";

export type RichSegment = string | { text: string; href: string };

/** Transparent image with tweakable CSS placement. */
export type BreakdownImage = {
  src: string;
  alt: string;
  /** Inline CSS to fine-tune position/size, e.g. { right: "-4%", bottom: "-18%", width: "55%" } */
  style?: React.CSSProperties;
};

export type Breakdown = {
  hero: {
    blocks: { heading: string; body: string }[];
    image?: BreakdownImage;
/** Image rendered below the text blocks in the left column (e.g. the suspension gif). */
    underText?: { src: string; alt: string; caption: string };
/** Video rendered below the text blocks in the left column (e.g. a process video). */
    video?: string;
  };
/** Optional vertically-stacked captioned images shown on the right of the hero card. */
  stack?: { src: string; alt: string; caption: string }[];
  cards: { heading: string; body: string; image?: BreakdownImage }[];
  lineArt?: BreakdownImage;
};

export type CadIsolation = {
  label: string;
  node: string;
  alternate?: { node: string; label: string; defaultLabel: string };
  showAlternateInFullView?: boolean;
};

export type Project = {
  slug: string;
  personal?: boolean;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  cover: string;
  summary: string;
  /**
   * Extended summary rendered as a non-bold paragraph below the main summary.
   * Mix plain strings and link objects. Example:
   *   details: [
   *     "I built it in ",
   *     { text: "Onshape", href: "https://onshape.com" },
   *     " over six months.",
   *   ]
   * Strings are concatenated as-is — include leading/trailing spaces yourself.
   */
  details?: RichSegment[];
  highlights: string[];
  skills: string[];
  gallery: { src: string; caption: string }[];
  galleryModel?: { src: string; caption: string; isolation?: CadIsolation; scene?: "garden" };
  cad?: { label: string; src: string }[];
  links?: { label: string; href: string }[];
  feature?: { title: string; body: string };
/** Extra process images shown under the interactive CAD toggle. */
  processShots?: { src: string; caption: string }[];
  /** Single embedded video shown under the interactive CAD toggle (replaces processShots). */
  processVideo?: string;
  breakdown?: Breakdown;
  /**
   * Bottom media section: embedded video on the left, downloadable PDF on the right.
   */
  media?: { videoUrl: string; pdf: { src: string; label: string } };

};

export const projects: Project[] = [
  {
    slug: "longhorn-racing-pedal-box",
    title: "Pedal Box.",
    tagline: "Lightweight brake and accelerator pedal design for Longhorn Racing Electric.",
    category: "Formula SAE",
    year: "2027 season",
    role: "Dynamics Mechanical Design Engineer",
    cover: pedalBoxCover,
    galleryModel: {
      src: pedalBoxField.url,
      caption: "Pedal Box CAD · Drag to rotate, scroll or pinch to zoom",
      isolation: {
        label: "pedals",
        node: "Pedals_Resting",
        alternate: { node: "Pedals_Pressed", defaultLabel: "Resting", label: "Pressed" },
        showAlternateInFullView: true,
      },
    },
    summary: "I worked on the brake and accelerator pedals for the 2027 Longhorn Racing Electric pedal box.",
    details: [
      "I reduced brake pedal mass from 0.62 to 0.30 lb using ANSYS-validated topology optimization under a 450 lbf pedal-face load. I verified less than 1 mm of deflection under off-axis loading and iterated the design for in-house 3-axis CNC milling. I also designed the carbon fiber accelerator pedal faces, including the geometry, molds, and laminate layups.",
    ],
    highlights: ["52% brake pedal mass reduction", "450 lbf pedal-face load", "Less than 1 mm off-axis deflection"],
    skills: ["SolidWorks", "ANSYS", "Topology optimization", "3-axis CNC milling", "Carbon fiber composites"],
    gallery: [
      { src: pedalBoxAssembly, caption: "Pedal box assembly with heel rest in SolidWorks" },
      { src: pedalBoxCad, caption: "Brake and accelerator pedal assembly in SolidWorks" },
      { src: pedalBoxCarbonFiber, caption: "Carbon fiber pedal face" },
      { src: pedalBoxTopology, caption: "Brake pedal topology study and convergence plot" },
      { src: pedalBoxBaseDrawing, caption: "Machining drawing for the pedal box base" },
    ],
  },
  {
    slug: "uro-flow-rig",
    title: "Uro Flow Rig.",
    tagline: "A four-axis nozzle testing rig for Throne Science.",
    category: "Throne Science",
    year: "2026",
    role: "R&D Engineering Intern",
    cover: uroFlowRigCover,
    galleryModel: {
      src: uroFlowRigField.url,
      caption: "Uro Flow Rig CAD · Drag to rotate, scroll or pinch to zoom",
    },
    summary: "I’m designing a four-degree-of-freedom test rig for repeatable, position-controlled nozzle testing to support AI audio prediction at Throne Science.",
    details: [
      "The rig integrates dual gantries, pivot mechanisms, fluid routing, motion control, and electronics. I’m responsible for mechanical and electrical development, including component sourcing, custom CAD, fluid delivery, and electronics enclosures. I’m developing the rig around manufacturing, assembly, and shipping constraints so it can be used at an external testing facility.",
    ],
    highlights: ["Four degrees of freedom", "Repeatable, position-controlled nozzle testing", "Designed for assembly and shipment"],
    skills: ["Mechanical design", "CAD", "Motion control", "Fluid routing", "Electronics integration"],
    gallery: [
      { src: uroFlowRigAssembly, caption: "Rig assembly with gantry and nozzle mount" },
      { src: uroFlowRigPivot, caption: "Nozzle positioning pivot and mounting bracket" },
      { src: uroFlowRigDrive, caption: "Gantry belt drive and guide rollers" },
    ],
  },
  {
    // Downpour
    slug: "downpour-2026",
    title: "Downpour.",
    tagline: "Design lead for a world-championship competitive robot.",
    category: "Robotics",
    year: "2026",
    role: "Subsystem Design Lead · Driver",
    cover: downpourCover,
    galleryModel: {
      src: "/__l5e/assets-v1/5797bdaf-9237-43b5-8c60-ba150b2115c7/downpour-wireframe.glb",
      caption: "Downpour CAD · Drag to rotate, scroll or pinch to zoom",
      isolation: { label: "shooter", node: "Closed", alternate: { node: "Open", label: "Open", defaultLabel: "Closed" } },
    },
    summary:
      "Downpour was our robot for the 2026 FIRST Robotics Competition game Rebuilt. The robot marked a milestone in our team's history, winning the Curie Division at the World Championship and competing in playoff matches on the Einsteins field. Downpour also featured at the Texas District Championship winning runner-up on its debut. The robot earned the Excellence in Engineering Award and Industrial Design Award.",
    details: [
      "Downpour was designed for a fast paced 3v3 game where robots collect foam balls, called \"fuel\", and score them in a hexagonal goal or \"hub\". As a mechanical design lead, I designed the Shooter Subsystem to launch the fuel into the goal. Iterating off of my previous turreted design, that shot a single stream of fuel, Downpour's shooter was designed to launch volleys of fuel using a full-width drum shooter.",
    ],
    feature: {
      title: "Drum Shooter Design",
      body: "The Shooter Subsystem is made up of three sub-assemblies which I designed using Onshape, including a superstructure, variable hood, and \"feeder\". The superstructure, constructed from a rigid tab-and-slot aluminum assembly, housed much of the robot's electronics including the power switch, radio, and cameras. Additionally, the structure packaged the 5 Kraken x60 motors used to power the shooter. One of the motors, linked to the hood via belts, controlled the pitch of the hood, allowing the robot to adjust its shot angle according to the distance between the robot and the goal. Three more motors powered the aluminum drum flywheel and polycarbonate back-rollers. Coated in rubber grip tape, these rollers minimized slip while maximizing moment of inertia. This helped maintain consistent wheel speed and reduced motor strain as the system worked to reach and maintain its PID targets during fuel launches. The remaining 2 motors were used to feed fuel from the robot's hopper into the shooter, agitating fuel and pulling it through the system.\n\nOnce the design was complete, parts were converted into manufacturing tickets in Jira to be claimed by members of the manufacturing team. All parts were designed with manufacturing in mind, using features such as tab and slot joints with machining and powder coating tolerances accounted for. Modular subsections also allowed us to add more motors or flywheel mass without redesigning the entire assembly. Using Jira, I ordered COTS parts and verified critical dimensions of parts manufactured in-house. Additionally, I oversaw the powdercoating of parts ensuring that each part was painted the correct color to remain true to the original design.\n\nOnce all parts were fabricated, labeled, and verified, I began assembly. Once the subsystem was constructed I worked with the electrical and software teams to integrate the shooter into the rest of the robot. This included providing wiring diagrams and gear ratios to convert motor rotations to mechanical output in code.",
    },
    highlights: [
      "FIRST World Championship Curie Division Winner",
      "FIRST In Texas District Championship Finalist",
      "1× Excellence in Engineering Award",
      "1× Industrial Design Award",
    ],
    skills: ["Onshape", "Fusion 360", "VCarve CAM", "Jira", "CNC Router", "Manual Lathe", "Root Cause Analysis"],
gallery: [
      { src: dp1, caption: "World Finals" },
      { src: dp2, caption: "World Championship" },
      { src: dp3, caption: "State Championship" },
      { src: dp4, caption: "A volley of 'fuel'" },
      { src: dp_parts, caption: "Aluminum sideplates" },
      { src: dp_cnc2, caption: "CNC routing of side plates" },
    ],
    cad: [
{ label: "Robot", src: dp_fullwire },
      { label: "Shooter", src: dp_isowire },
    ],
    links: [
      { label: "CAD Release", href: "https://www.chiefdelphi.com/t/frc-6800-valor-2026-robot-cad-release/520715" },
      { label: "Behind the Bumpers", href: "https://www.youtube.com/watch?v=mPNj9xn-3dk" },
      { label: "Worlds Finals", href: "https://www.youtube.com/watch?v=8blsQjuCjso" },
    ],
processShots: [
      { src: dp_cnc2, caption: "Alumnium shooter parts machined on Laguna IQ CNC" },
      { src: dp_parts, caption: "Post-processed and sandblasted parts prepared for powdercoating" },
    ],
    processVideo: vid4,
  },

  {
    //Drizzle
    slug: "drizzle-2026",
    title: "Drizzle.",
    tagline: "Design lead for 400 degree turreted ball launcher.",
    category: "Robotics",
    year: "2026",
    role: "Subsystem Design Lead · Driver",
    cover: drizzleCover,
    galleryModel: {
      src: "/models/drizzle-wireframe.glb",
      caption: "Drizzle CAD · Drag to rotate, scroll or pinch to zoom",
      isolation: { label: "shooter", node: "Shooter" },
    },
    summary:
      "Drizzle was our first robot for the 2026 FIRST Robotics Competition game Rebuilt. The robot debuted at the FIT Space City District Event winning the competition and earning the Excellence in Engineering Award. The robot later won the FIT Manor District Event and was awarded the Engineering Inspiration Award.",
    details: [
      "Similar to our second robot Downpour, Drizzle was designed for a fast paced 3v3 game where robots collect foam balls, called \"fuel\", and score them in a hexagonal goal or \"hub\". As a mechanical design lead, I designed the Turret and Shooter Subsystems to launch the fuel into the goal from anywhere on the field. Using a turret and adjustable hood, I was able to design a ball launcher that could shoot from any distance both stationary and while moving.",
    ],
    feature: {
      title: "Turret Design",
      body: "The Turret Subsystem was made up of a rotating turret, compact shooter, and adjustable hood which I designed using Onshape. The turret was limited to roughly 400 degrees of rotation and used bi-directional cable chain to route wiring between the rotating and stationary sections. The turret rings were designed around a 7 inch diameter bearing and required precise machining, tapping, and heat shrinking to assemble the components together. The compact packaging of the turret and shooter mechanism allowed the shooter to rotate without taking up unnecessary space on the robot. The hood used a cycloidal drive to provide torque and precision required to adjust the launch angle.\n\nPackaging was the main constraint throughout the design. The turret has to fit the bearing, drive system, shooter, hood, motors, and cable chain within a limited footprint while maintaining enough clearance for the full range of motion. I designed the turret rings and mounting interfaces around the manufacturing process, accounting for machining tolerances and the fit between the bearing and surrounding components so the turret could be assembled and serviced without removing the entire mechanism.\n\nOnce the design was complete, I worked with the manufacturing team to machine and assemble the turret components. The rings required precision machining and tapping, while the bearing interfaces used heat fitting to achieve the required fit. After fabrication, I assembled the turret and shooter and worked with the electrical and software teams to integrate the rotating mechanism, including routing the wiring through the cable chain and providing the mechanical details needed to control the turret and hood.",
    },
processVideo: vid1,

    highlights: [
      "2× District Event Winner",
      "2× Excellence in Engineering Award",
      "1× Engineering Inspiration Award",
    ],
    skills: ["Onshape", "Fusion 360", "VCarve CAM", "Jira", "CNC Router", "Manual Lathe", "Root Cause Analysis"],
gallery: [
      { src: drParts1, caption: "Aluminum turret rings and side plates." },
      { src: drParts2, caption: "Billet aluminum turret plate." },
      { src: drParts3, caption: "Powdercoated side plates." },
    ],
cad: [
      { label: "Robot", src: drRobot },
      { label: "Shooter", src: drShooter },
    ],
    links: [
      { label: "CAD Release", href: "https://www.chiefdelphi.com/t/frc-6800-valor-2026-robot-cad-release/520715" },
      { label: "Competition Recap", href: "https://www.youtube.com/watch?v=RchRocvoG1o" },
      { label: "Match Footage", href: "https://www.youtube.com/watch?v=hm_5HpkTdnI" },
    ],
  },
  {
    //Deadlock
    slug: "deadlock-2025",
    title: "Deadlock.",
    tagline: "Climber and pivot design for a championship climbing robot.",
    category: "Robotics",
    year: "2025",
    role: "Subsystem Design Lead · Driver",
    cover: deadlockCover,
    galleryModel: {
      src: "/__l5e/assets-v1/861605e5-5db4-4b7e-82df-2251042eaf53/deadlock-wireframe.glb",
      caption: "Deadlock CAD · Drag to rotate, scroll or pinch to zoom",
      isolation: { label: "climber", node: "Climber" },
    },
    summary:
      "Deadlock was our robot for the 2025 FIRST Robotics Competition game REEFSCAPE. The game centered around scoring coral on a reef and ended with robots climbing onto hanging cages. Deadlock won two district events and the Texas District Championship in a clean sweep. The robot also received three Industrial Design Awards and one Autonomous Award. I spent the season designing and fabricating mechanisms for Deadlock and had the opportunity to drive the robot throughout the season.",
    details: [
      "I worked on the climber, which was designed to grapple onto a cage hanging from a chain and lift the entire robot off the ground. I designed the latch mechanism and pivot system around the forces generated during the climb, using motor curves and lever arm calculations to determine the required torque. I also calculated the robot's center of gravity during the climb to make sure the robot would remain balanced once it was hanging from the cage. The final design helped Deadlock rank in the top three robots in the world for climb EPA (Estimated Points Added, a measure of how much a robot's climbing performance contributed to its overall match performance).",
    ],
    feature: {
      title: "Climb Mechanism",
      body: "The climber went through several prototypes as we tested different ways to reliably engage the cage. The original design used an active latch with powered rollers to pull the cage into the mechanism. After testing, I changed the design to a passive latch with a larger contact surface. This made the mechanism easier to line up with the cage and removed the need to actively control the latch during the climb. Motor curve and lever arm calculations were used to size the pivot gearbox around the torque required to lift the robot.\n\nThe pivot location was selected using center of gravity calculations to keep the robot balanced while hanging from the cage. I first 3D printed the mechanism to test the geometry and mounting points before moving to machined aluminum for the final design. The final assembly was designed in Onshape and manufactured through our shop. I oversaw the manufacturing process, managed the BOM, and tracked parts through Jira before assembling the entire climber subsystem myself.",
    },
    highlights: [
      "2× District Event Winner",
      "Texas District Championship Winner",
      "3× Industrial Design Award",
      "1× Autonomous Award",
      "Top 3 world climb EPA",
    ],
    skills: ["Onshape", "Motor Curve Analysis", "Lever Arm Calculations", "Center of Gravity Analysis", "Jira", "CNC Machining", "3D Printing", "Manual Assembly"],
gallery: [
      { src: dl1, caption: "Completed climber assembly." },
      { src: dl2, caption: "Early high-fidelity prototype." },
      { src: dl3, caption: "Active roller assembly" },
    ],
cad: [
      { label: "Robot", src: dlRobot },
      { label: "Climber", src: dlClimber },
    ],
links: [
      { label: "CAD Release", href: "https://www.chiefdelphi.com/t/frc-6800-valor-2025-robot-deadlock-cad-release/508432" },
      { label: "Behind The Bumpers", href: "https://www.youtube.com/watch?v=-xSD9j92NOI" },
      { label: "Worlds Finals", href: "https://www.youtube.com/watch?v=2N2O7YF4prM&time_continue=1&source_ve_path=NzY3NTg&embeds_referring_euri=https%3A%2F%2Fwww.thebluealliance.com%2F" },
    ],
processVideo: vid3,
  },
  {
    //Flatline
    slug: "flatline-2024",
    title: "Flatline.",
    tagline: "Two-sided pivoting shooter for a rookie-season robot.",
    category: "Robotics",
    year: "2024",
    role: "Subsystem Design Lead",
    cover: flatlineCover,
    galleryModel: {
      src: "/__l5e/assets-v1/fe0e246c-030e-4772-ac72-f844a19f2329/flatline-wireframe.glb",
      caption: "Flatline CAD · Drag to rotate, scroll or pinch to zoom",
      isolation: {
        label: "shooter",
        node: "Lowered",
        alternate: { node: "Raised", label: "Raised", defaultLabel: "Lowered" },
      },
    },
    summary:
      "Flatline was our robot for the 2024 FIRST Robotics Competition game CRESCENDO. The game centered around collecting foam disks called “notes” and scoring them in the Speaker and Amp before climbing the Stage at the end of the match. Flatline received two Industrial Design Awards and an Excellence in Engineering Award during the season. I was a rookie on the team and worked as the sole designer of the shooter in Onshape before overseeing its fabrication and assembly.",
    details: [
      "I designed the shooter as a two sided system that could launch notes from either end of the robot. The design went through two major iterations, starting with a low pivot and four independently driven flywheels before moving to a lighter high pivot design with a split axle. The final shooter could rotate to shoot in any direction while maintaining a compact package and minimal spin up time. The shooter also integrated directly with our intake, allowing the robot to collect and shoot notes from either side.",
    ],
    feature: {
      title: "Double Sided Shooter",
      body: "The first shooter used four independently driven flywheels to launch the note, with a pair of motors powering the roller that pushed the note into the wheels. Running the flywheels at independent velocities allowed us to control the amount of spin applied to the note and improve its stability in flight. A rack and pinion mechanism controlled the pitch of the shooter, allowing it to pivot while keeping the flywheel assembly compact.\n\nThe second iteration moved to a higher pivot and a split axle design that allowed the shooter to rotate from above the assembly. A gearbox connected to the pivot through a chain controlled the rotation, while a built in chain tensioner allowed the chain to be tightened between matches without disassembling the mechanism. The shooter superstructure also housed the climber and other mechanisms while mounting directly to the intake on either side of the robot. The final design could take shots from anywhere in the close zone with minimal flywheel spin up time.\n\nI designed both iterations in Onshape and used Jira to oversee fabrication and track the parts inventory after completing the CAD. The final shooter was manufactured using a combination of powder coating, CNC routing, lathe work, milling, and 3D printing. I worked with four other students during assembly to build the shooter and mount it to the robot. The mounting system was designed as a modular interface so the completed shooter could be installed on the robot without rebuilding the surrounding structure.",
    },
    highlights: [
      "2× Industrial Design Award",
      "1× Excellence in Engineering Award",
    ],
    skills: ["Onshape", "Jira", "CNC Routing", "Manual Lathe", "Milling", "3D Printing", "Powder Coating", "Modular Assembly"],
gallery: [
      { src: flat1, caption: "Flatline preparing to climb.." },
      { src: flat2, caption: "Scoring postion." },
      { src: flat3, caption: "Backwards shot mechanism." },
      { src: flat5, caption: "Early robot prototype" },
      { src: flat6, caption: "First FRC mechanism assembled." },
    ],
cad: [
      { label: "Robot", src: flRobot },
      { label: "Shooter", src: flShooter },
    ],
    processVideo: vid2,
    links: [
      { label: "CAD Release", href: "https://www.chiefdelphi.com/t/frc-6800-valor-2024-robot-flatline-cad-release/477631" },
      { label: "Competition Recap", href: "https://www.youtube.com/watch?v=6y90XuAoIDo" },
      { label: "Match Footage", href: "https://www.youtube.com/watch?v=cn-iiBR3G8k" },
    ],
  },
  {
    slug: "valor-cad-challenge",
    title: "Valor CAD Challenge.",
    tagline: "An online FTC design challenge built from the ground up.",
    category: "Event · Design",
    year: "2024 — Present",
    role: "Lead Organizer",
    cover: valorChallengeCover,
    galleryModel: {
      src: vccField.url,
      caption: "Valor CAD Challenge field · Drag to rotate, scroll or pinch to zoom",
    },
    summary:
      "The Valor CAD Challenge was an online engineering competition that I co organized to give students around the world a realistic robotics design experience outside of the normal competition season. Participants completed engineering work under deadlines and presented their solutions to a panel of experienced judges.",
    details: [
      "Over roughly fifty hours I helped create nearly every part of the competition. I designed the full field and game elements in Onshape, wrote the game manual and rules, created the branding in Figma, built presentation material in Canva, managed communication through Discord, secured three hundred dollars in sponsorships from Studica and goBILDA, coordinated judging with students from teams across the country, and helped run the final livestream. The challenge received twenty eight submissions from more than sixty students who collectively spent over one thousand hours designing their robots, and the awards livestream reached more than seventeen hundred viewers while distributing three hundred dollars in sponsored prizes.",
    ],
    highlights: [
      "117 participants worldwide",
      "15-page mock game manual",
      "28 submissions judged",
      "750-viewer livestream ceremony",
    ],
    skills: ["Onshape", "Event Production", "Technical Writing", "Livestream Direction", "Sponsor Relations"],
gallery: [
      { src: su1, caption: "15 Page Competition Rulebook." },
      { src: su2, caption: "FIRST Updates Now livestream." },
      { src: su3, caption: "CAD Challenge submission." },
      { src: su4, caption: "Scoring rubric and awards." },
    ],
links: [
      { label: "Livestream", href: "https://www.youtube.com/watch?v=qjLuDLwSYGI&time_continue=1&source_ve_path=NzY3NTg&embeds_referring_euri=https%3A%2F%2Fwww.chiefdelphi.com%2F" },
      { label: "Chief Delphi Thread", href: "https://www.chiefdelphi.com/t/valor-cad-challenge-2025/503656" },
      { label: "Discord Server", href: "https://discord.com/invite/tNkAa9uqwM" },
    ],
    media: {
      videoUrl: "https://www.youtube.com/embed/qjLuDLwSYGI?si=u9VznB1GNOrXcM-N",
      pdf: {
        src: vccStackUp,
        label: "VCC 2025 Stack Up",
      },
    },
  },
  {
    slug: "smart-garden",
    personal: true,
    title: "Smart Garden",
    tagline: "A 3D-printed indoor herb garden with automatic lighting and watering.",
    category: "3D Printing · Automation",
    year: "2026 — Present",
    role: "Independent Designer & Builder",
    cover: smartGardenCover,
    galleryModel: {
      src: "/models/smart-garden-wireframe.glb",
      scene: "garden",
      caption: "Basil, parsley, rosemary & mint · Drag to rotate, scroll or pinch to zoom",
    },
    summary:
      "I’m building a modular countertop herb garden inspired by the Auk Mini 2. It uses only 3D-printed pieces and basic components, automatically manages the grow light and watering, and costs about one-fifth as much as the commercial kit.",
    highlights: ["Four modular growing pots", "Automatic lighting and watering", "About one-fifth of the cost of the Auk Mini 2"],
    skills: ["CAD", "3D Printing", "Prototyping", "Automation"],
    gallery: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

const hiddenProjectSlugs = new Set(["longhorn-racing-pedal-box", "uro-flow-rig"]);
export const isHiddenProject = (slug: string) => hiddenProjectSlugs.has(slug);
export const publicProjects = projects.filter(({ slug }) => !isHiddenProject(slug));
