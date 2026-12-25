/* ============ PHOTO CONFIGURATION ============
 To replace a photo: put the new file in assets/images/..., then edit src, w, h and caption.
 cat: gathering | voices | create | smiles | awards | together
 Delete a line to remove a photo from the whole site. No names of children here, please. */
window.CRCI_PHOTOS = [
  {"id": "1625111", "src": "assets/images/hangouts/1625111.webp", "w": 1500, "h": 1125, "cat": "gathering", "caption": "A circle of friends under the big tree"},
  {"id": "1625112", "src": "assets/images/hangouts/1625112.webp", "w": 1125, "h": 1500, "cat": "gathering", "caption": "Around the wooden table"},
  {"id": "1625115", "src": "assets/images/hangouts/1625115.webp", "w": 1125, "h": 1500, "cat": "gathering", "caption": "Everyone settled in the shade"},
  {"id": "1625125", "src": "assets/images/hangouts/1625125.webp", "w": 844, "h": 1500, "cat": "gathering", "caption": "Listening in"},
  {"id": "1625340", "src": "assets/images/hangouts/1625340.webp", "w": 1500, "h": 1125, "cat": "gathering", "caption": "CRCi colours in the circle"},
  {"id": "1625342", "src": "assets/images/hangouts/1625342.webp", "w": 1500, "h": 1125, "cat": "gathering", "caption": "A lively afternoon"},
  {"id": "1625393", "src": "assets/images/hangouts/1625393.webp", "w": 1125, "h": 1500, "cat": "gathering", "caption": "The circle from another side"},
  {"id": "1625394", "src": "assets/images/hangouts/1625394.webp", "w": 1125, "h": 1500, "cat": "gathering", "caption": "Balloons, banner and company"},
  {"id": "1626095", "src": "assets/images/hangouts/1626095.webp", "w": 1125, "h": 1500, "cat": "gathering", "caption": "Addressing the family"},
  {"id": "dsc-8549", "src": "assets/images/hero/dsc-8549.webp", "w": 1500, "h": 998, "cat": "together", "caption": "The whole family on the field"},
  {"id": "dsc-8561", "src": "assets/images/hero/dsc-8561.webp", "w": 1500, "h": 998, "cat": "together", "caption": "Peace signs and CRCi shirts"},
  {"id": "dsc-8567", "src": "assets/images/hero/dsc-8567.webp", "w": 1500, "h": 998, "cat": "together", "caption": "Together in front of the banner"},
  {"id": "dsc-8572", "src": "assets/images/hero/dsc-8572.webp", "w": 1500, "h": 998, "cat": "together", "caption": "Showing off what we made"},
];
/* Which photos appear where (use the id of a photo above) */
window.CRCI_SLOTS = {
  students: ["dsc-8567","dsc-8572","1625393","1625394","1626095","1625111","1625115","dsc-8549"],
  story:    ["dsc-8567","1625394","dsc-8572"],
  faces:    ["dsc-8561","1625340","1625342","1626095","1625112","1625125"],
  smiles:   ["dsc-8561","dsc-8572","1625112","1625342","dsc-8567","1625125"],
  daily:    ["dsc-8549","dsc-8567","dsc-8561","1625340","1625111","dsc-8572"]
};
