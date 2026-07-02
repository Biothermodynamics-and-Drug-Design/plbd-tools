// Settings for eet.html

// const url_const = "https://192.168.50.157/db/";
// const database = "DBP";

const url_plbd = "https://shadow.plbd.org";
const url_table_description = "https://shadow.plbd.org/doc/db/schemas/main-database-description.xml";
const url_plbd_tools = "https://tools.plbd.org";
const url_const = "db/";
const database = "main";
const table_base = "enthalpy_int_stats";
const suffix_names = "?format=csv&rows=0";
const url_col_titles = "site-titles/main.json";
const url_compound_table = "https://shadow.plbd.org/db/main/compound";
const url_tools_cb = "https://tools.plbd.org/cb.html";
const url_tools_ia = "https://tools.plbd.org/ia.html";
// const url_tools_xs = "https://tools.plbd.org/xs.html";
// const url_tools_st = "https://tools.plbd.org/st.html";
const url_tools_tc = "https://tools.plbd.org/tc.html";
const url_tools_eep = "https://tools.plbd.org/eep.html";
const url_tools_eet = "https://tools.plbd.org/eet.html";
const url_analysis = "https://shadow.plbd.org/db/main";
const url_data = "https://shadow.plbd.org/db/main";
const url_experiments = "https://shadow.plbd.org/db/main/experiment_";
const initOffColumns = [];
const proteinGroupsDB =     [ "ca01", "ca02", "ca03", "ca04", 
                              "ca05a", "ca05b", "ca06", "ca07", 
                              "ca09", "ca12", "ca13", "ca14" ];
const proteinGroupsRoman =  [ "CA I",  "CA II",  "CA III",  "CA IV",
                              "CA VA", "CA VB",  "CA VI",   "CA VII",
                              "CA IX", "CA XII", "CA XIII", "CA XIV",];
const columns = [
  {
    "name": "rNr",
    "title": "Nr",
    "show": 1
  },
  {
    "name": "compound_id",
    "title": "Cmpd ID",
    "show": 1
  },
  {
    "name": "name",
    "title": "Cmpd name",
    "show": 1
  },
  {
    "name": "temperature",
    "title": "<i>T</i>",
    "show": 1
  },
  {
    "name": "ca01",
    "title": "CA I",
    "show": 1
  },
  {
    "name": "ca02",
    "title": "CA II",
    "show": 1
  },
  {
    "name": "ca03",
    "title": "CA III",
    "show": 1
  },
  {
    "name": "ca04",
    "title": "CA IV",
    "show": 1
  },
  {
    "name": "ca05a",
    "title": "CA VA",
    "show": 1
  },
  {
    "name": "ca05b",
    "title": "CA VB",
    "show": 1
  },
  {
    "name": "ca06",
    "title": "CA VI",
    "show": 1
  },
  {
    "name": "ca07",
    "title": "CA VII",
    "show": 1
  },
  {
    "name": "ca09",
    "title": "CA IX",
    "show": 1
  },
  {
    "name": "ca12",
    "title": "CA XII",
    "show": 1
  },
  {
    "name": "ca13",
    "title": "CA XIII",
    "show": 1
  },
  {
    "name": "ca14",
    "title": "CA XIV",
    "show": 1
  },  
  {
    "name": "revision_id",
    "title": "Rev.",
    "show": 1
  }
];
const colorDPProtein = [                                    // Colors for data points by protein group
  "rgb(0, 0, 0)",   "rgb(0, 127, 0)", "rgb(127, 0, 0)", 
  "rgb(0, 127, 127)",   "rgb(74, 0, 127)", "rgb(127, 0, 127)", 
  "rgb(63, 102, 225)",   "rgb(255, 0, 255)", "rgb(255, 0, 0)", 
  "rgb(0, 0, 138)",   "rgb(209, 102, 28)", "rgb(127, 127, 0)", 
  "rgb(255, 255, 255)",   "rgb(127, 127, 255)", "rgb(255, 127, 255)", 
  "rgb(0, 255, 255)",   "rgb(127, 255, 255)", "rgb(245, 245, 245)"
]  
const methodsAndParameters = [
  {
    parameter: "dbh",
    dgSource: "itc",
    db_table: "enthalpy_int_stats",
    suffix: "dbh_int_itc",
    units: "kJ/mol",
    title: "ITC ΔH<sub>int</sub>" 
  },  
  {  
    parameter: "dbg",
    dgSource: "tsa",
    db_table: "enthalpy_int_stats",
    suffix: "dbg_int_tsa",
    units: "kJ/mol",
    title: "TSA ΔG<sub>int</sub>" 
  },
  {
    parameter: "dbg",
    dgSource: "itc",
    db_table: "enthalpy_int_stats",
    suffix: "dbg_int_itc",
    units: "kJ/mol",
    title: "ITC ΔG<sub>int</sub>" 
  },  
  {  
    parameter: "tds",
    dgSource: "tsa",
    db_table: "enthalpy_int_stats",
    suffix: "dbg_int_tsa",
    units: "kJ/mol",
    title: "TSA -TΔS<sub>int</sub>" 
  },
  {
    parameter: "tds",
    dgSource: "itc",
    db_table: "enthalpy_int_stats",
    suffix: "dbg_int_itc",
    units: "kJ/mol",
    title: "ITC -TΔS<sub>int</sub>" 
  }
]