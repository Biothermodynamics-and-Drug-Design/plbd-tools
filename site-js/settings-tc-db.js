// Settings for tc.html

const url_plbd = "https://shadow.plbd.org";
const url_plbd_tools = "https://tools.plbd.org";

const url_const = "db/";
const database = "main";
const url_proxy = "../db/";

// const database = "DBP";
// const url_proxy = "../vm/";

const url_par = "?format=json&rows=99999";
const url_analysis = "https://shadow.plbd.org/db/main";
const url_data = "https://shadow.plbd.org/db/main";
const url_experiments = "https://shadow.plbd.org/db/main/experiment_";

const distinctTables = ["all_method_kd_obs_stats_log10", 
                        "all_method_kd_int_stats_log10"];

const edgesForMethodsLog10M = [
  {method: "tsa", edges: [-15, -13.00, -12.00,  -3.70,  -2.70,  0]},
  {method: "itc", edges: [-15,  -9.00,  -8.00,  -5.70,  -4.70,  0]},
  {method: "sfa", edges: [-15,  -9.00,  -8.00,  -4.00,  -3.00,  0]},
  {method: "spr", edges: [-15, -10.00,  -9.00,  -4.00,  -3.00,  0]}
];
const edgesForMethodsKjMol = [
  {method: "tsa", edges: [-100, -77.19, -71.25, -21.90, -16.03, 10]},
  {method: "itc", edges: [-100, -53.44, -47.50, -33.84, -27.90, 10]},
  {method: "sfa", edges: [-100, -53.44, -47.50, -23.75, -17.81, 10]},
  {method: "spr", edges: [-100, -59.38, -53.44, -23.75, -17.81, 10]}
];

const methodsAndParameters = [
  {
    parameter: "kd-obs",
    method: "tsa",
    axis_title: "TSA - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> observed, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "kd_obs_tsa",
    units: "log10(M)"
  },  
  {
    parameter: "kd-obs",
    method: "itc",
    axis_title: "ITC - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> observed, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "kd_obs_itc",
    units: "log10(M)"
  },
  {
    parameter: "kd-obs",
    method: "sfa",
    axis_title: "SFA - IC<tspan style=\"font-size:65%;baseline-shift:sub\">50</tspan> observed, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "ic50_sfa",
    units: "log10(M)" 
  },
  {
    parameter: "kd-obs",
    method: "spr",
    axis_title: "SPR - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> observed, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "k_ed_obs_spr",
    units: "log10(M)" 
  },
  {
    parameter: "dg-obs",
    method: "tsa",
    axis_title: "TSA - Δ<tspan style=\"font-style:italic\">G</tspan> observed",
    db_table: "all_method_kd_obs_stats_log10, kJ/mol",
    suffix_parameter: "kd_obs_tsa",
    units: "kJ/mol" 
  },
  {
    parameter: "dg-obs",
    method: "itc",
    axis_title: "ITC - Δ<tspan style=\"font-style:italic\">G</tspan> observed, kJ/mol",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "kd_obs_itc",
    units: "kJ/mol" 
  },
  {
    parameter: "dg-obs",
    method: "sfa",
    axis_title: "SFA - Δ<tspan style=\"font-style:italic\">G</tspan> observed (from IC<tspan style=\"font-size:65%;baseline-shift:sub\">50</tspan>), kJ/mol",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "ic50_sfa",
    units: "kJ/mol" 
  },
  {
    parameter: "dg-obs",
    method: "spr",
    axis_title: "SPR - Δ<tspan style=\"font-style:italic\">G</tspan> observed, kJ/mol",
    db_table: "all_method_kd_obs_stats_log10",
    suffix_parameter: "k_ed_obs_spr",
    units: "kJ/mol" 
  },
  {
    parameter: "kd-int",
    method: "tsa",
    axis_title: "TSA - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> intrinsic, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_tsa",
    units: "log10(M)" 
  },
  {
    parameter: "kd-int",
    method: "itc",
    axis_title: "ITC - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> intrinsic, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_itc",
    units: "log10(M)"  
  },
  {
    parameter: "kd-int",
    method: "sfa",
    axis_title: "SFA - IC<tspan style=\"font-size:65%;baseline-shift:sub\">50</tspan> intrinsic, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_sfa",
    units: "log10(M)" 
  },
  {
    parameter: "kd-int",
    method: "spr",
    axis_title: "SPR - <tspan style=\"font-style:italic\">K</tspan><tspan style=\"font-size:65%;baseline-shift:sub\">d</tspan> intrinsic, log<tspan style=\"font-size:65%;baseline-shift:sub\">10</tspan>(M)",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_spr",
    units: "log10(M)" 
  },
  {
    parameter: "dg-int",
    method: "tsa",
    axis_title: "TSA - Δ<tspan style=\"font-style:italic\">G</tspan> intrinsic, kJ/mol",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_tsa",
    units: "kJ/mol"  
  },
  {
    parameter: "dg-int",
    method: "itc",
    axis_title: "ITC - Δ<tspan style=\"font-style:italic\">G</tspan> intrinsic, kJ/mol",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_itc",
    units: "kJ/mol"  
  },
  {
    parameter: "dg-int",
    method: "sfa",
    axis_title: "SFA - Δ<tspan style=\"font-style:italic\">G</tspan> intrinsic (from IC<tspan style=\"font-size:65%;baseline-shift:sub\">50</tspan>), kJ/mol",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_sfa",
    units: "kJ/mol"  
  },
  {
    parameter: "dg-int",
    method: "spr",
    axis_title: "SPR - Δ<tspan style=\"font-style:italic\">G</tspan> intrinsic, kJ/mol",
    db_table: "all_method_kd_int_stats_log10",
    suffix_parameter: "kd_int_spr",
    units: "kJ/mol"  
  }
];

const columnsObs = [
  "id", "compound_id", "name", "formula_file", "smiles", "protein_labels", "protein_names", "protein_group", "temperatures", "temperature_avg", 
  "ids_tsa", "log10_kd_obs_tsa", "n_tsa", "log10_min_kd_obs_tsa", "log10_max_kd_obs_tsa", "log10_sig_kd_obs_tsa", "cmpd_max_conc_tsa", 
  "ids_itc", "log10_kd_obs_itc", "n_itc", "log10_min_kd_obs_itc", "log10_max_kd_obs_itc", "log10_sig_kd_obs_itc", 
  "ids_sfa", "log10_ic50_sfa", "n_sfa", "log10_min_ic50_sfa", "log10_max_ic50_sfa", "log10_sig_ic50_sfa", "cmpd_max_conc_sfa", 
  "ids_spr", "log10_k_ed_obs_spr", "n_spr", "log10_min_k_ed_obs_spr", "log10_max_k_ed_obs_spr", "log10_sig_k_ed_obs_spr", "cmpd_max_conc_spr", 
  "revision_id"];

const columnsInt = [
  "id", "compound_id", "name", "formula_file", "smiles", "protein_labels", "protein_names", "protein_group", "temperatures", "temperature_avg", 
  "ids_tsa", "log10_kd_int_tsa", "n_tsa", "log10_min_kd_int_tsa", "log10_max_kd_int_tsa", "log10_sig_kd_int_tsa", "cmpd_max_conc_tsa", 
  "ids_itc", "log10_kd_int_itc", "n_itc", "log10_min_kd_int_itc", "log10_max_kd_int_itc", "log10_sig_kd_int_itc", 
  "ids_sfa", "log10_kd_int_sfa", "n_sfa", "log10_min_kd_int_sfa", "log10_max_kd_int_sfa", "log10_sig_kd_int_sfa", "cmpd_max_conc_sfa", 
  "ids_spr", "log10_kd_int_spr", "n_spr", "log10_min_kd_int_spr", "log10_max_kd_int_spr", "log10_sig_kd_int_spr", "cmpd_max_conc_spr", 
  "revision_id"];

const outColumnGroups = [
  {
    name: "common",
    columns: ["id", "revision_id", "temperatures", "temperature_avg"]
  },
  {
    name: "compound",
    columns: ["compound_id", "name", "smiles"]
  },
  {
    name: "protein",
    columns: ["protein_labels", "protein_names", "protein_group"]
  },
  {
    type: "obs",
    method: "tsa",
    columns: ["ids_tsa", "log10_kd_obs_tsa", "n_tsa", "log10_min_kd_obs_tsa", "log10_max_kd_obs_tsa", "log10_sig_kd_obs_tsa", "cmpd_max_conc_tsa"]
  },
  {
    type: "obs",
    method: "itc",
    columns: ["ids_itc", "log10_kd_obs_itc", "n_itc", "log10_min_kd_obs_itc", "log10_max_kd_obs_itc", "log10_sig_kd_obs_itc"]
  },
  {
    type: "obs",
    method: "sfa",
    columns: ["ids_sfa", "log10_ic50_sfa", "n_sfa", "log10_min_ic50_sfa", "log10_max_ic50_sfa", "log10_sig_ic50_sfa", "cmpd_max_conc_sfa"]
  },
  {
    type: "obs",
    method: "spr",
    columns: ["ids_spr", "log10_k_ed_obs_spr", "n_spr", "log10_min_k_ed_obs_spr", "log10_max_k_ed_obs_spr", "log10_sig_k_ed_obs_spr", "cmpd_max_conc_spr"]
  },
  {
    type: "int",
    method: "tsa",
    columns: ["ids_tsa", "log10_kd_int_tsa", "n_tsa", "log10_min_kd_int_tsa", "log10_max_kd_int_tsa", "log10_sig_kd_int_tsa", "cmpd_max_conc_tsa"]
  },
  {
    type: "int",
    method: "itc",
    columns: ["ids_itc", "log10_kd_int_itc", "n_itc", "log10_min_kd_int_itc", "log10_max_kd_int_itc", "log10_sig_kd_int_itc"]
  },
  {
    type: "int",
    method: "sfa",
    columns: ["ids_sfa", "log10_kd_int_sfa", "n_sfa", "log10_min_kd_int_sfa", "log10_max_kd_int_sfa", "log10_sig_kd_int_sfa", "cmpd_max_conc_sfa"]
  },
  {
    type: "int",
    method: "spr",
    columns: ["ids_spr", "log10_kd_int_spr", "n_spr", "log10_min_kd_int_spr", "log10_max_kd_int_spr", "log10_sig_kd_int_spr", "cmpd_max_conc_spr"]
  },

];
