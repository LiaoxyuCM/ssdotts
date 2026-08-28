import Ssdot from "../dist/ssdot.js";

const obj: Ssdot = new Ssdot();

console.log(obj.run(
  "Slash (\\/) is a special character, so we need/n't/ to escape it with a backslash (\\\\) to use it\\..The/ first but not the/ second line!." //  2 backslashes => 1 backslash
))

