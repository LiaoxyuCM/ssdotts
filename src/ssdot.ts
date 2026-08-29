type f_noparam = () => void;
type f_reqstr = (chr: string) => void;

type f_noptuple = [f_noparam, f_noparam, f_noparam];

interface SAction {
  ".": f_noptuple;
  "\\": f_noptuple;
  "/": f_noptuple;
  otherwise: [f_reqstr, f_reqstr, f_reqstr]
}

export default class Ssdot {
  residue: string;
  stat: 0 | 1 | 2;
  private syntax_allowed: {
    ".": boolean,
    "\\": boolean,
    "/": boolean
  }

  constructor({
    allow_backslash = true,
    allow_slash = true
  }: {
    allow_backslash?: boolean,
    allow_slash?: boolean,
  } = {}) {
    this.residue = "";
    this.stat = 0;
    this.syntax_allowed = {
      ".": true, // Core feature
      "\\": allow_backslash,
      "/": allow_slash
    }
  }

  run(code: string): string {
    let result: string = "";
    const action: SAction = {
      ".": [
        () => {result += this.residue+"\n"; this.residue = ""},
        () => {this.residue += "."; this.stat = 0},
        () => {}
      ],
      "\\": [
        () => {this.stat = 1},
        () => {this.residue += "\\"; this.stat = 0},
        () => {}
      ],
      "/": [
        () => {this.stat = 2},
        () => {this.residue += "/"; this.stat = 0},
        () => {this.stat = 0}
      ],
      otherwise: [
        (chr: string) => {this.residue += chr},
        (chr: string) => {this.residue += chr; this.stat = 0},
        (chr: string) => {if (chr) {return} /* Bypass unused vars check */ }
      ]
    };
    code.split("").forEach((ch: string) => {
      switch (ch) {
        case ".": case "\\": case "/":
          if (this.syntax_allowed[ch]) {
            action[ch][this.stat]();
            break;
          }
        default:
          action.otherwise[this.stat](ch);
          break;
      }
    });
    return result;
  }
}
