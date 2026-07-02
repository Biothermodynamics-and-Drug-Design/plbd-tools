// Settings for eep.html

const url_plbd = "https://shadow.plbd.org";
const url_plbd_tools = "https://tools.plbd.org";
const url_const = "db/";
const database = "main";
const url_proxy = "../db/";
const url_par = "?format=json&rows=99999";
const url_analysis = "https://shadow.plbd.org/db/main";
const url_data = "https://shadow.plbd.org/db/main";
const url_experiments = "https://shadow.plbd.org/db/main/experiment_";


const distinctTables = ["enthalpy_int_stats"];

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
];

const outColumns = [ "id", "compound_id", "name", "smiles", 
  "protein_labels", "protein_names", "protein_group", "temperature", 
  "ids_tsa", "n_tsa", "dbg_int_tsa", "min_dbg_int_tsa", "max_dbg_int_tsa", "sig_dbg_int_tsa", "ids_itc", "n_itc", "dbg_int_itc", "min_dbg_int_itc", "max_dbg_int_itc", "sig_dbg_int_itc", "dbh_int_itc", "min_dbh_int_itc", "max_dbh_int_itc", "sig_dbh_int_itc", "revision_id"
];