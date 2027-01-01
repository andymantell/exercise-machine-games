// Where a yacht's masts, booms and forestay are, as tools/close/moorings.py prints them while it makes way-sloop and way-ketch. m: along her from her stern, to port, and over the water.
export const RIGS = {
  sloop: {long: 9.8, masts: [{k: 0.98, foot: [5.7, 0.0, 1.316], top: [5.542, 0.0, 13.2], boom: [5.64, 0.0, 2.084], end: [2.0, 0.0, 2.064], sheet: 1.028, stay: [[9.68, 0.0, 1.405], [5.546, 0.0, 12.843]]}]},
  ketch: {long: 12.8, masts: [{k: 1.28, foot: [8.1, 0.0, 1.571], top: [7.92, 0.0, 15.0], boom: [8.04, 0.0, 2.524], end: [3.7, 0.0, 2.504], sheet: 1.152, stay: [[12.68, 0.0, 1.85], [7.925, 0.0, 14.597]]}, {k: 0.922, foot: [1.7, 0.0, 1.109], top: [1.582, 0.0, 9.8], boom: [1.64, 0.0, 2.359], end: [-0.9, 0.0, 2.339], sheet: 1.32, stay: null}]},
};
