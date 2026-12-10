// Scene background images, keyed by scene id — shared by create.tsx (shown
// while picking a scene) and the face compositor (the existing scene/body
// stays intact and only the marked face is replaced).
import bassImg from "@assets/bass_fishing.jpg_1780096222901.jpeg";
import boatCruisingImg from "@assets/boat_cruising.png";
import jetSkiingImg from "@assets/jet_skiing.png";
import trophyCatchImg from "@assets/trophy_catch_v2_1796617344349.jpg";
import dockUnwindImg from "@assets/dock_unwind_1796617344350.jpg";
import lakeCampImg from "@assets/lake_camp_1796617344350.jpg";
import docksideBreakImg from "@assets/image_1796718516751.png";
import canoeAdventureImg from "@assets/image_1796718533226.png";
import sunsetCruiseImg from "@assets/image_1796718541876.png";

export const SCENE_IMAGES: Record<string, string> = {
  "bass-fishing": bassImg,
  "boat-cruising": boatCruisingImg,
  "jet-skiing": jetSkiingImg,
  "trophy-catch": trophyCatchImg,
  "dock-unwind": dockUnwindImg,
  "lake-camp": lakeCampImg,
  "dockside-break": docksideBreakImg,
  "canoe-adventure": canoeAdventureImg,
  "sunset-cruise": sunsetCruiseImg,
};

// Face locations in the fixed scene assets, in original-image pixels. These
// select the intended person (the surfer, driver, or angler), not a bystander.
// Explicit landmarks also support the small faces in the wider boat scenes.
export const SCENE_FACE_TARGETS: Record<string, {
  bounds: [number, number, number, number];
  eyes: [[number, number], [number, number]];
}> = {
  "bass-fishing": { bounds: [525, 129, 37, 52], eyes: [[536, 147], [550, 148]] },
  "boat-cruising": { bounds: [199, 149, 59, 64], eyes: [[214, 173], [238, 175]] },
  "jet-skiing": { bounds: [282, 54, 34, 47], eyes: [[292, 74], [308, 75]] },
  "trophy-catch": { bounds: [878, 170, 78, 92], eyes: [[900, 194], [928, 194]] },
  "dock-unwind": { bounds: [813, 256, 92, 100], eyes: [[850, 281], [882, 281]] },
  "lake-camp": { bounds: [955, 372, 90, 112], eyes: [[987, 414], [1018, 414]] },
  "dockside-break": { bounds: [549, 274, 52, 54], eyes: [[566, 282], [589, 282]] },
  "canoe-adventure": { bounds: [558, 188, 60, 64], eyes: [[569, 208], [597, 208]] },
  "sunset-cruise": { bounds: [539, 282, 87, 104], eyes: [[556, 319], [594, 319]] },
};
