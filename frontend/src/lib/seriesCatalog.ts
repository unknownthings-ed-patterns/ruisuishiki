/**
 * 静的系列のカタログ（学習者ビューの入口で表示）。
 *
 * 教師が作った系列は localStorage 経由で別途取得する（teacherStorage.ts）。
 * このカタログは「ruisuishiki が最初から用意した系列」のリスト。
 *
 * 大人の自己教育・小学生の算数・高校生の数学Ⅰ・A、すべて同じ
 * 学習者ビューで歩ける（同一エンジン・複数領域）。
 */

import { ALGEBRA_1_SERIES_LIST } from "./seriesAlgebra";
import {
  STAT_INFERENCE_SERIES_LIST,
  STAT_RV_SERIES,
  STAT_VAR_SERIES,
  STAT_BINOM_SERIES,
  STAT_TRANSFORM_SERIES,
  STAT_JOINT_SERIES,
  STAT_SUM_SERIES,
  STAT_CONT_SERIES,
  STAT_NORMAL_SERIES,
  STAT_STANDARDIZE_SERIES,
  STAT_APPROX_SERIES,
  STAT_SAMPLING_SERIES,
  STAT_ESTIMATE_SERIES,
  STAT_PROPORTION_SERIES,
  STAT_TEST_SERIES,
} from "./seriesStatInference";
import {
  SEQUENCE_SERIES_LIST,
  SEQ_ARITH_SERIES,
  SEQ_ARITH_SUM_SERIES,
  SEQ_GEO_SERIES,
  SEQ_GEO_SUM_SERIES,
  SEQ_SIGMA_SERIES,
  SEQ_DIFF_SERIES,
  SEQ_TELESCOPE_SERIES,
  SEQ_SN_AN_SERIES,
  SEQ_GROUP_SERIES,
  SEQ_RECUR_SERIES,
  SEQ_RECUR_LINEAR_SERIES,
  SEQ_INDUCTION_SERIES,
} from "./seriesSequence";
import {
  ALGEBRA_2_SERIES_LIST,
  ALGEBRA2_DIFF_SERIES,
} from "./seriesAlgebra2";
import {
  MATH3_LIMITS_SERIES_LIST,
  M3L_INTRO_SERIES,
  M3L_GEO_SERIES,
  M3L_POLY_SERIES,
  M3L_EXP_SERIES,
  M3L_SQRT_SERIES,
  M3L_RECUR_SERIES,
  M3L_SQUEEZE_SERIES,
  M3L_SERIES_DEF_SERIES,
  M3L_GEOSERIES_SERIES,
  M3L_CONV_SERIES,
} from "./seriesMath3Limits";
import {
  MATH3_DIFF_SERIES_LIST,
  M3D_LIM_INFTY_SERIES,
  M3D_LIM_ZERO_SERIES,
  M3D_LIM_SIDE_SERIES,
  M3D_CONT_DEF_SERIES,
  M3D_DEF_SERIES,
  M3D_DIFFCONT_SERIES,
  M3D_POW_SERIES,
  M3D_PROD_SERIES,
  M3D_QUOT_SERIES,
  M3D_CHAIN_SERIES,
  M3D_INV_SERIES,
} from "./seriesMath3Diff";
import {
  MATH3_VARIOUS_DIFF_SERIES_LIST,
  M3VD_TRIG_LIM_SERIES,
  M3VD_SUM_PROD_SERIES,
  M3VD_TRIG_DIFF_SERIES,
  M3VD_TRIG_COMB_SERIES,
  M3VD_LOG_SERIES,
  M3VD_NATLOG_SERIES,
  M3VD_EXP_SERIES,
  M3VD_ELIM_SERIES,
  M3VD_LOGDIFF_SERIES,
} from "./seriesMath3VariousDiff";
import {
  M3DA_TANGENT_SERIES,
  M3DA_EXTREMUM_SERIES,
  M3DA_GRAPH_SERIES,
  M3DA_CONCAVE_SERIES,
  M3DA_EQUATION_SERIES,
  M3DA_SQUEEZE_SERIES,
  M3DA_IVT_SERIES,
  M3DA_MVT_SERIES,
  M3DA_PARAM_SERIES,
  M3DA_VELOCITY_SERIES,
  M3DA_IMPLICIT_SERIES,
  MATH3_DIFF_APP_SERIES_LIST,
} from "./seriesMath3DiffApp";
import {
  M3INT_BASIC_SERIES,
  M3INT_LOG_SERIES,
  M3INT_RESHAPE_SERIES,
  M3INT_TRACE_SERIES,
  M3INT_SUBST_SERIES,
  M3INT_PARTS_SERIES,
  M3INT_CYCLE_SERIES,
  M3INT_DEFINITE_SERIES,
  M3INT_DSUBST_SERIES,
  M3INT_TRIGSUB_SERIES,
  M3INT_DPARTS_SERIES,
  MATH3_INTEGRAL_SERIES_LIST,
} from "./seriesMath3Integral";
import {
  M3IA_AREA_SERIES,
  M3IA_PARAM_SERIES,
  M3IA_VOLUME_SERIES,
  M3IA_SLICE_SERIES,
  M3IA_DISTANCE_SERIES,
  M3IA_ARC_SERIES,
  M3IA_RIEMANN_SERIES,
  M3IA_SUMLIM_SERIES,
  M3IA_INEQ_SERIES,
  M3IA_FTC_SERIES,
  MATH3_INTEGRAL_APP_SERIES_LIST,
} from "./seriesMath3IntegralApp";
import {
  M3CV_ELLIPSE_SERIES,
  M3CV_STRETCH_SERIES,
  M3CV_HYPERBOLA_SERIES,
  M3CV_PARABOLA_SERIES,
  M3CV_TANGENT_SERIES,
  M3CV_TANGENT_FROM_SERIES,
  M3CV_CONIC_SERIES,
  M3CV_POLAR_SERIES,
  M3CV_POLAR_EQ_SERIES,
  M3CV_POLAR_CURVE_SERIES,
  MATH3_CURVES_SERIES_LIST,
} from "./seriesMath3Curves";
import { CAT_MAP_SERIES, CAT_COMPOSE_SERIES, CAT_CLOSURE_SERIES, CAT_LAWS_SERIES, CAT_ISO_SERIES, CAT_MONOID_SERIES, CAT_FUNCTOR_SERIES, CAT_NAT_SERIES, CAT_PRODUCT_SERIES, CAT_PUSHOUT_SERIES, CAT_ADJOINT_SERIES, CATEGORY_SERIES_LIST } from "./seriesCategory";
import {
  MATH3_VECTOR_SERIES_LIST,
  M3V_QUANTITY_SERIES,
  M3V_TRANSFORM_SERIES,
  M3V_DIVISION_SERIES,
  M3V_INDEPENDENT_SERIES,
  M3V_POSITION_SERIES,
  M3V_DOT_SERIES,
  M3V_MEASURE_SERIES,
  M3V_COMPONENT_SERIES,
  M3V_LINE_SERIES,
  M3V_SPACE_SERIES,
  M3V_COPLANAR_SERIES,
  M3V_SPACE_COORD_SERIES,
  M3V_SPACE_LINE_SERIES,
} from "./seriesMath3Vector";
import {
  MATH3_COMPLEX_SERIES_LIST,
  M3C_PLANE_SERIES,
  M3C_ABS_SERIES,
  M3C_CONJ_SERIES,
  M3C_MULT_SERIES,
  M3C_POLAR_SERIES,
  M3C_DEMOIVRE_SERIES,
  M3C_NTHROOT_SERIES,
  M3C_ROTATE_SERIES,
  M3C_ANGLE_SERIES,
  M3C_SHAPE_SERIES,
  M3C_LOCUS_SERIES,
} from "./seriesMath3Complex";
import {
  MATH3_FUNCTIONS_SERIES_LIST,
  M3F_DEVICE_SERIES,
  M3F_DOMAIN_SERIES,
  M3F_COMPOSE_SERIES,
  M3F_DECOMPOSE_SERIES,
  M3F_FRAC_GRAPH_SERIES,
  M3F_FRAC_SOLVE_SERIES,
  M3F_INVERSE_SERIES,
  M3F_IRRATIONAL_SERIES,
} from "./seriesMath3Functions";
import {
  EXP_LOG_SERIES_LIST,
  XEL_EXP_EQUATION_SERIES,
  XEL_EXP_EXTEND_SERIES,
  XEL_EXP_GRAPH_SERIES,
  XEL_EXP_QUADRATIC_SERIES,
  XEL_LOG_DEF_SERIES,
  XEL_LOG_LAWS_SERIES,
  XEL_LOG_GRAPH_SERIES,
  XEL_LOG_EQUATION_SERIES,
  XEL_COMMON_LOG_SERIES,
} from "./seriesExpLog";
import {
  COUNT_BASIC_SERIES,
  COUNT_PRODSUM_SERIES,
  COUNT_SUBTRACT_SERIES,
  COUNT_DIVIDE_SERIES,
  COUNT_PERM_SERIES,
  COUNT_REPPERM_SERIES,
  COUNT_COMB_SERIES,
  COUNT_CIRCULAR_SERIES,
  COUNT_SAMEKIND_SERIES,
  COUNT_BIJECTION_SERIES,
  COUNTING_SERIES_LIST,
} from "./seriesCounting";
import {
  PROB_DEF_SERIES,
  PROB_COUNT_SERIES,
  PROB_ADDSUB_SERIES,
  PROB_MULT_SERIES,
  PROB_REPEAT_SERIES,
  PROB_COND_SERIES,
  PROB_POSTERIOR_SERIES,
  PROB_EXPECT_SERIES,
  PROBABILITY_SERIES_LIST,
} from "./seriesProbability";
import {
  SET_ELEMENT_SERIES,
  SET_OPERATION_SERIES,
  SET_COMPLEMENT_SERIES,
  LOGIC_PROPOSITION_SERIES,
  LOGIC_CONTRAPOSITIVE_SERIES,
  LOGIC_NECSUF_SERIES,
  LOGIC_PROOF_SERIES,
  SET_LOGIC_SERIES_LIST,
} from "./seriesSetLogic";
import {
  DATA_HISTOGRAM_SERIES,
  DATA_TRANSFORM_SERIES,
  DATA_CENTER_SERIES,
  DATA_ASSUMED_MEAN_SERIES,
  DATA_QUARTILE_SERIES,
  DATA_OUTLIER_SERIES,
  DATA_HYPOTHESIS_SERIES,
  DATA_VARIANCE_SERIES,
  DATA_CORRELATION_SERIES,
  DATA_ANALYSIS_SERIES_LIST,
} from "./seriesDataAnalysis";
import {
  GEO_BISECTOR_SERIES,
  GEO_CEVA_SERIES,
  GEO_MENELAUS_SERIES,
  GEO_CENTERS_SERIES,
  GEO_INSCRIBED_SERIES,
  GEO_CYCLIC_TANGENT_SERIES,
  GEO_POWER_SERIES,
  GEOMETRY_SERIES_LIST,
} from "./seriesGeometry";
import {
  INT_GENERAL_DIO_SERIES,
  INT_CRT_SERIES,
  INT_LINEAR_DIO_SERIES,
  INT_EUCLID_SERIES,
  INT_REMAINDER_SERIES,
  INT_GCD_LCM_SERIES,
  INT_FACTORIZATION_SERIES,
  INT_PRIME_SERIES,
  INT_BASE_N_SERIES,
  INT_DIVISIBLE_SERIES,
  INTEGER_SERIES_LIST,
} from "./seriesInteger";
import {
  TRIG_ADDITION_SERIES,
  TRIG_COMPOSITION_SERIES,
  TRIG_DOUBLE_HALF_SERIES,
  TRIG_EQUATION_SERIES,
  TRIG_GENERAL_ANGLE_SERIES,
  TRIG_GRAPH_SERIES,
  TRIG_IDENTITY_SERIES,
  TRIG_PROPERTY_SERIES,
  TRIG_RADIAN_SERIES,
  TRIG_SERIES_LIST,
} from "./seriesTrig";
import {
  ADV_BUNDLE_SERIES,
  ADV_CIRCLE_EQUATION_SERIES,
  ADV_COMPLEX_FACTORIZATION_SERIES,
  ADV_COMPLEX_NEW_NUMBER_SERIES,
  ADV_COMPLEX_QUADRATIC_SOLUTIONS_SERIES,
  ADV_COMPLEX_ROOT_COEFFICIENT_SERIES,
  ADV_LINEAR_PROGRAMMING_SERIES,
  ADV_LOCUS_SERIES,
  ADV_PARAMETRIC_SERIES,
  ADV_REGION_SERIES,
  ADV_CIRCLE_LINE_SERIES,
  ADV_CIRCLE_TANGENT_SERIES,
  ADV_LINE_EQUATION_SERIES,
  ADV_NUMBER_LINE_SERIES,
  ADV_POINT_LINE_DISTANCE_SERIES,
  ADV_REMAINDER_THEOREM_SERIES,
  ADVANCED_SERIES_LIST,
} from "./seriesAdvanced";
import { RATIO_BASIC_SERIES } from "./seriesData";
import {
  NE_NUMBER_EXPANSION_SERIES,
  NE_EXPONENT_LAW_SERIES,
  NE_EXPANSION_SERIES,
  NE_FACTORING_SERIES,
  NE_LINEAR_INEQUALITY_SERIES,
  NE_QUAD_FACTOR_SOLVE_SERIES,
  NE_COMPLETING_SQUARE_SERIES,
  NE_DISCRIMINANT_SERIES,
  NUMBERS_EXPRESSIONS_SERIES_LIST,
} from "./seriesNumbersExpressions";
import {
  FG_FUNCTION_LINEAR_SERIES,
  FG_QUAD_STANDARD_SERIES,
  FG_QUAD_GENERAL_GRAPH_SERIES,
  FG_QUAD_MINMAX_SERIES,
  FG_FUNCTION_NOTATION_SERIES,
  FG_QUAD_THREE_FORMS_SERIES,
  FG_QUAD_INEQUALITY_SERIES,
  FG_QUAD_PARAMETER_SERIES,
  FUNCTIONS_GRAPHS_SERIES_LIST,
} from "./seriesFunctionsGraphs";
import {
  TR_TAN_RATIO_SERIES,
  TR_SINCOS_SERIES,
  TR_SPECIAL_SERIES,
  TR_AREA_COSINE_SERIES,
  TR_OBTUSE_SERIES,
  TR_IDENTITY_RATIO_SERIES,
  TR_COSINE_APP_SERIES,
  TR_SINE_LAW_SERIES,
  TRIG_RATIO_SERIES_LIST,
} from "./seriesTrigRatio";
import {
  E5_DECIMAL_PLACE_SERIES,
  E5_DECIMAL_MULT_SERIES,
  E5_DECIMAL_DIV_SERIES,
  E5_DECIMAL_DIV_ALGORITHM_SERIES,
  ELEMENTARY_5_DECIMAL_SERIES_LIST,
} from "./seriesElementary5Decimal";
import {
  E5_DECIMAL_DIV_PURE_DECIMAL_SERIES,
  E5_DECIMAL_DIV_REMAINDER_SERIES,
  E5_DECIMAL_DIV_ROUNDING_SERIES,
  ELEMENTARY_5_DIVISION_SERIES_LIST,
} from "./seriesElementary5Division";
import {
  E5_EVEN_ODD_SERIES,
  E5_LCM_SERIES,
  E5_FRACTION_DECIMAL_SERIES,
  E5_FRACTION_ADD_SERIES,
  ELEMENTARY_5_FRACTION_SERIES_LIST,
} from "./seriesElementary5Fraction";
import {
  E5_PROPORTION_SERIES,
  E5_CHANGE2_SERIES,
  ELEMENTARY_5_RELATION_SERIES_LIST,
} from "./seriesElementary5Relation";
import {
  E1_ORDER_SERIES,
  ELEMENTARY_1_ORDER_SERIES_LIST,
} from "./seriesElementary1Order";
import {
  E6_SYMMETRY_SERIES,
  E6_SCALE_SERIES,
  E6_CIRCLE_AREA_SERIES,
  E6_PRISM_VOLUME_SERIES,
  E6_ESTIMATE_SERIES,
  ELEMENTARY_6_GEO_SERIES_LIST,
} from "./seriesElementary6Geo";
import {
  E1_COMPARE_SERIES,
  E1_CLOCK_SERIES,
  ELEMENTARY_1_MEASURE_SERIES_LIST,
} from "./seriesElementary1Measure";
import {
  E2_LENGTH_SERIES,
  E2_VOLUME_UNIT_SERIES,
  E2_METER_SERIES,
  ELEMENTARY_2_MEASURE_SERIES_LIST,
} from "./seriesElementary2Measure";
import {
  E2_TIME_SERIES,
  E2_GRAPH_TABLE_SERIES,
  ELEMENTARY_2_TIME_SERIES_LIST,
} from "./seriesElementary2Time";
import {
  E3_KM_WEIGHT_SERIES,
  E3_TIME_SERIES,
  ELEMENTARY_3_MEASURE_SERIES_LIST,
} from "./seriesElementary3Measure";
import {
  E3_MULT_COLUMN2_SERIES,
  ELEMENTARY_3_MULT2_SERIES_LIST,
} from "./seriesElementary3Mult2";
import {
  E3_BAR_GRAPH_SERIES,
  E4_LINE_GRAPH_SERIES,
  ELEMENTARY_3_DATA_SERIES_LIST,
  ELEMENTARY_4_DATA_SERIES_LIST,
} from "./seriesElementary34Data";
import {
  E5_MEAN_SERIES,
  E5_RATIO_GRAPH_SERIES,
  ELEMENTARY_5_DATA_SERIES_LIST,
} from "./seriesElementary5Data";
import {
  E6_DATA_SERIES,
  E6_COUNTING_SERIES,
  ELEMENTARY_6_DATA_SERIES_LIST,
} from "./seriesElementary6Data";
import {
  E5_VOLUME_SERIES,
  E5_POLYGON_ANGLE_SERIES,
  E5_CONGRUENT_FIGURES_SERIES,
  E5_CIRCUMFERENCE_SERIES,
  E5_REGULAR_POLYGON_SERIES,
  ELEMENTARY_5_SOLID_SERIES_LIST,
} from "./seriesElementary5Solid";
import {
  E5_PARALLELOGRAM_SERIES,
  E5_TRIANGLE_AREA_SERIES,
  E5_TRAPEZOID_AREA_SERIES,
  E5_PRISM_SERIES,
  ELEMENTARY_5_AREA_SERIES_LIST,
} from "./seriesElementary5Area";
import {
  E1_SHAPES_SERIES,
  ELEMENTARY_1_GEO_SERIES_LIST,
} from "./seriesElementary1Geo";
import {
  E2_POLYGONS_SERIES,
  E2_BOX_SERIES,
  ELEMENTARY_2_GEO_SERIES_LIST,
} from "./seriesElementary2Geo";
import {
  E3_CIRCLE_SERIES,
  E3_TRIANGLES_SERIES,
  ELEMENTARY_3_GEO_SERIES_LIST,
} from "./seriesElementary3Geo";
import {
  E4_ANGLE_SERIES,
  ELEMENTARY_4_ANGLE_SERIES_LIST,
} from "./seriesElementary4Angle";
import {
  E4_PARALLEL_SERIES,
  E4_CUBOID_SERIES,
  E4_AREA_SERIES,
  ELEMENTARY_4_GEO_SERIES_LIST,
} from "./seriesElementary4Geo";
import {
  E4_TIMES_COMPARE_SERIES,
  E4_CHANGE_SERIES,
  ELEMENTARY_4_RELATION_SERIES_LIST,
} from "./seriesElementary4Relation";
import {
  E5_PER_UNIT_SERIES,
  E5_SPEED_SERIES,
  ELEMENTARY_5_RATE_SERIES_LIST,
} from "./seriesElementary5Rate";
import {
  E6_RATIO_SERIES,
  E6_PROPORTION_INVERSE_SERIES,
  ELEMENTARY_6_RELATION_SERIES_LIST,
} from "./seriesElementary6Relation";
import {
  E6_LETTERS_SERIES,
  E6_FRACTION_INT_SERIES,
  E6_FRACTION_TIMES_SERIES,
  ELEMENTARY_6_NUMBER_SERIES_LIST,
} from "./seriesElementary6Number";
import {
  E6_FRACTION_MULT_SERIES,
  E6_FRACTION_DIV_SERIES,
  ELEMENTARY_6_FRACTION_SERIES_LIST,
} from "./seriesElementary6Fraction";
import {
  CALCULUS_SERIES_LIST,
  CALC_AREA_APP_SERIES,
  CALC_AREA_SERIES,
  CALC_DEFINITE_SERIES,
  CALC_DERIVATIVE_SERIES,
  CALC_EQUATION_SERIES,
  CALC_EXTREMUM_SERIES,
  CALC_FUND_SERIES,
  CALC_INCREASE_SERIES,
  CALC_INDEFINITE_SERIES,
  CALC_RATE_SERIES,
  CALC_TANGENT_SERIES,
} from "./seriesCalculus";
import {
  MIDDLE_SCHOOL_SERIES_LIST,
} from "./seriesMiddle";
import {
  MA_SIGNED_NUMBER_SERIES,
  MA_SIGNED_ADDSUB_SERIES,
  MA_SIGNED_MULDIV_SERIES,
  MA_SIGNED_FOUR_OPS_SERIES,
  MIDDLE_ALGEBRA_SERIES_LIST,
} from "./seriesMiddleAlgebra";
import { MA_EXPR_NOTATION_SERIES } from "./seriesMiddleExpr5";
import { MA_EXPR_POLYNOMIAL_SERIES } from "./seriesMiddleExpr6";
import { MA_EXPR_MONOMIAL_VALUE_SERIES } from "./seriesMiddleExpr7";
import { MA_EXPR_EXPLAIN_SERIES } from "./seriesMiddleExpr8";
import { MA_EQ_BALANCE_SERIES } from "./seriesMiddleEq9";
import { MA_EQ_LINEAR_SERIES } from "./seriesMiddleEq10";
import { MA_EQ_LINEAR_APPLY_SERIES } from "./seriesMiddleEq11";
import { MA_EQ_SIMUL_SERIES } from "./seriesMiddleEq12";
import { MA_EQ_SIMUL_APPLY_SERIES } from "./seriesMiddleEq13";
import { MA_FN_PROPORTION_SERIES } from "./seriesMiddleFn14";
import { MA_FN_INVERSE_SERIES } from "./seriesMiddleFn15";
import { MA_FN_LINEAR_SERIES } from "./seriesMiddleFn16";
import { MA_FN_EQUATION_GRAPH_SERIES } from "./seriesMiddleFn17";
import { MA_FN_LINEAR_APPLY_SERIES } from "./seriesMiddleFn18";
import { MA_EXPR_APPLY_SERIES } from "./seriesMiddleExpr19";
import { MA_SQRT_SERIES } from "./seriesMiddleSqrt20";
import { MA_SQRT_MULDIV_SERIES } from "./seriesMiddleSqrt21";
import { MA_SQRT_ADDSUB_SERIES } from "./seriesMiddleSqrt22";
import { MA_QUAD_EQ_APPLY_SERIES } from "./seriesMiddleEq23";
import { MA_QUAD_FN_SERIES } from "./seriesMiddleQuad24";
import { MA_QUAD_CHANGE_SERIES } from "./seriesMiddleQuad25";
import { MA_QUAD_LINE_SERIES } from "./seriesMiddleQuad26";
import { MA_RELFREQ_SERIES } from "./seriesMiddleData27";
import { MA_SAMPLING_SERIES } from "./seriesMiddleData28";
import { MG_MOVE_SERIES } from "./seriesMiddleGeo29";
import {
  E1_COUNT_SERIES,
  E1_TEEN_SERIES,
  E1_ADDITION_SERIES,
  E1_SUBTRACTION_SERIES,
  E1_CARRY_SERIES,
  E1_BORROW_SERIES,
  E1_COMPOSE_SERIES,
  E1_HUNDRED_SERIES,
  ELEMENTARY_1_NUMBER_SERIES_LIST,
} from "./seriesElementary1Number";
import {
  E2_THREE_DIGIT_SERIES,
  E2_FOUR_DIGIT_SERIES,
  E2_COLUMN_SERIES,
  E2_COLUMN_HUNDREDS_SERIES,
  E2_PART_WHOLE_SERIES,
  ELEMENTARY_2_NUMBER_SERIES_LIST,
} from "./seriesElementary2Number";
import {
  E2_MULT_MEANING_SERIES,
  E2_TIMES_TABLE_SERIES,
  E2_HALF_SERIES,
  ELEMENTARY_2_MULT_SERIES_LIST,
} from "./seriesElementary2Mult";
import {
  E3_TIMES_EXTEND_SERIES,
  E3_DIVISION_SERIES,
  E3_REMAINDER_SERIES,
  E3_MULT_COLUMN_SERIES,
  ELEMENTARY_3_MULT_SERIES_LIST,
} from "./seriesElementary3Mult";
import {
  E3_TEN_THOUSAND_SERIES,
  E3_COLUMN_MENTAL_SERIES,
  E3_DECIMAL_SERIES,
  E3_FRACTION_SERIES,
  E3_BOX_EQUATION_SERIES,
  ELEMENTARY_3_NUMBER_SERIES_LIST,
} from "./seriesElementary3Number";
import {
  E4_OKU_CHO_SERIES,
  E4_ROUNDING_SERIES,
  E4_DECIMAL_PLACE_SERIES,
  E4_FRACTION_SERIES,
  ELEMENTARY_4_NUMBER_SERIES_LIST,
} from "./seriesElementary4Number";
import {
  E4_DIV_COLUMN1_SERIES,
  E4_DIV_COLUMN2_SERIES,
  E4_ORDER_RULES_SERIES,
  E4_DECIMAL_INT_SERIES,
  ELEMENTARY_4_MULT_SERIES_LIST,
} from "./seriesElementary4Mult";
import { MG_CONSTRUCTION_SERIES } from "./seriesMiddleGeo30";
import { MG_SECTOR_SERIES } from "./seriesMiddleGeo31";
import { MG_SPACE_SERIES } from "./seriesMiddleGeo32";
import { MG_SOLID_MEASURE_SERIES } from "./seriesMiddleGeo33";
import { MG_ANGLES_SERIES } from "./seriesMiddleGeo34";
import { MG_CONGRUENCE_SERIES } from "./seriesMiddleGeo35";
import { MG_ISOSCELES_SERIES } from "./seriesMiddleGeo36";
import { MG_PARALLELOGRAM_SERIES } from "./seriesMiddleGeo37";
import { MG_EQUAL_AREA_SERIES } from "./seriesMiddleGeo38";
import { MG_SIMILAR_SERIES } from "./seriesMiddleGeo39";
import { MG_PARALLEL_RATIO_SERIES } from "./seriesMiddleGeo40";
import { MG_AREA_RATIO_SERIES } from "./seriesMiddleGeo41";
import { MG_SIMILAR_APPLY_SERIES } from "./seriesMiddleGeo42";
import { MG_INSCRIBED_SERIES } from "./seriesMiddleGeo43";
import { MG_TANGENT_SERIES } from "./seriesMiddleGeo44";
import { MG_PYTHAGORAS_SERIES } from "./seriesMiddleGeo45";
import { MG_PYTHAGORAS_PLANE_SERIES } from "./seriesMiddleGeo46";
import { MG_PYTHAGORAS_SPACE_SERIES } from "./seriesMiddleGeo47";
import {
  PROOF_AM_GM_SERIES,
  PROOF_BINOMIAL_SERIES,
  PROOF_CUBIC_SERIES,
  PROOF_DIVISION_SERIES,
  PROOF_EQUALITY_SERIES,
  PROOF_IDENTITY_SERIES,
  PROOF_INEQUALITY_SERIES,
  PROOF_RATIONAL_SERIES,
  PROOF_SERIES_LIST,
} from "./seriesProof";
import { STATISTICS_SERIES_LIST } from "./seriesStats";
import type { LearnerSeries, VariationOp } from "./types";

export type SeriesSubject =
  | "elem_number"
  | "elem_measure"
  | "elem_geo"
  | "elem_data"
  | "middle"
  | "middle_geo"
  | "secondary"
  | "secondary2"
  | "secondary3"
  | "university"
  | "tertiary"
  | "advanced";

/** subject の表示順（カタログでこの順に並べる）。 */
export const SUBJECT_ORDER: SeriesSubject[] = [
  "elem_number",
  "elem_measure",
  "elem_geo",
  "elem_data",
  "middle",
  "middle_geo",
  "secondary",
  "secondary2",
  "secondary3",
  "university",
  "tertiary",
  "advanced",
];

/** subject ごとのグループ見出し（subjectLabel と独立に持つ）。 */
export const SUBJECT_GROUP_LABEL: Record<SeriesSubject, string> = {
  // 小学校は学習指導要領の4領域の鎖で分ける（2026-12-18 裁定・docs/elementary_backbone_chains_2026-12-18.md §7-5）
  elem_number: "小学校算数 数と計算",
  elem_measure: "小学校算数 測定・変化と関係",
  elem_geo: "小学校算数 図形",
  elem_data: "小学校算数 データの活用",
  middle: "中学校数学 代数編",
  middle_geo: "中学校数学 幾何編",
  secondary: "高校数学Ⅰ・A",
  secondary2: "高校数学Ⅱ・B",
  secondary3: "高校数学Ⅲ・C",
  university: "大学への橋",
  tertiary: "統計・データ分析",
  // 将来用：高校数学を「分野別」（方程式・図形・関数 等）で
  // ハイレベル課題に取り組むコース。池田洋介『方程式・図形・関数からとらえる
  // 数学の基礎 分野別 標準問題精講』（旺文社）が出発点の候補。
  // entry がない間はカタログから消える（SUBJECT_ORDER.filter で空グループは省略）。
  advanced: "高校 ハイレベル",
};

export type CatalogEntry = {
  series: LearnerSeries;
  /** 対象学年・領域の表示用 */
  subject: SeriesSubject;
  /** 領域ラベル */
  subjectLabel: string;
  /** 簡易説明 */
  shortDescription: string;
  /**
   * 単元グループ（小見出し）。同じ subject の中で複数の単元を
   * グルーピングするとき使う。たとえば「高校 入門」の中で
   * 「数Ⅰ・A 2 次関数」「数Ⅱ・B 図形と方程式」と分ける。
   * 同じ値の連続する entry に対して小見出しが 1 度だけ描画される。
   */
  topicGroup?: string;
};

export const STATIC_CATALOG: CatalogEntry[] = [
  /* === 小学校（1〜6年・4領域の鎖。背骨 docs/elementary_backbone_chains_2026-12-18.md）=== */
  /* 1年「数と計算」の核（背骨 docs/elementary_e1_number_design.md・2026-12-18） */
  {
    series: E1_COUNT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 かずと 1たい1",
  },
  {
    series: E1_COMPOSE_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 いくつと いくつ",
  },
  {
    series: E1_TEEN_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 10より おおきい かず",
  },
  {
    series: E1_HUNDRED_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 おおきい かず（100より おおきい かずまで）",
  },
  {
    series: E1_ADDITION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 あわせて・ふえると（たしざん）",
  },
  {
    series: E1_SUBTRACTION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 のこりは・ちがいは（ひきざん）",
  },
  {
    series: E1_CARRY_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 くりあがりの ある たしざん",
  },
  {
    series: E1_BORROW_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 くりさがりの ある ひきざん",
  },
  {
    series: E1_ORDER_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "1年 なんばんめと けいさん",
  },
  /* 2年「数と計算」A1・A2（背骨 docs/elementary_e2_number_design.md・2026-12-18） */
  {
    series: E2_THREE_DIGIT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 3けたの数",
  },
  {
    series: E2_FOUR_DIGIT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 4けたの数",
  },
  {
    series: E2_COLUMN_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 たし算・ひき算のひっ算",
  },
  {
    series: E2_COLUMN_HUNDREDS_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 3けたのひっ算",
  },
  {
    series: E2_PART_WHOLE_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 たし算とひき算（図で考える）",
  },
  {
    series: E2_MULT_MEANING_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 かけ算の いみ",
  },
  {
    series: E2_TIMES_TABLE_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 九九を つくる",
  },
  {
    series: E2_HALF_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "2年 分数（半分）",
  },
  /* 3年「数と計算」（背骨 docs/elementary_e3_number_design.md・2026-12-19）。鎖の順＝大きい数→筆算・暗算→（A3 かけ算・わり算 4本＝seriesElementary3Mult.ts はここに入る）→小数→分数→□の式 */
  {
    series: E3_TEN_THOUSAND_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 大きい数のしくみ",
  },
  {
    series: E3_COLUMN_MENTAL_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 大きい数の筆算・暗算",
  },
  /* 3年 A3 かけ算・わり算（背骨 docs/elementary_e3_mult_design.md） */
  {
    series: E3_TIMES_EXTEND_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 九九を広げる",
  },
  {
    series: E3_DIVISION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 わり算",
  },
  {
    series: E3_REMAINDER_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 あまりのあるわり算",
  },
  {
    series: E3_MULT_COLUMN_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 かけ算の筆算",
  },
  {
    series: E3_MULT_COLUMN2_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 かけ算の筆算（2けたをかける）",
  },
  {
    series: E3_DECIMAL_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 小数",
  },
  {
    series: E3_FRACTION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 分数",
  },
  {
    series: E3_BOX_EQUATION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "3年 □を使った式",
  },
  /* 4年「数と計算」（背骨 docs/elementary_e4_number_design.md・elementary_e4_mult_design.md・2026-12-23） */
  {
    series: E4_OKU_CHO_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 1億より大きい数",
  },
  {
    series: E4_DIV_COLUMN1_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 わり算の筆算（1けたでわる）",
  },
  {
    series: E4_DIV_COLUMN2_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 わり算の筆算（2けたでわる）",
  },
  {
    series: E4_ROUNDING_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 がい数",
  },
  {
    series: E4_ORDER_RULES_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 計算のきまり",
  },
  {
    series: E4_DECIMAL_PLACE_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 小数のしくみ",
  },
  {
    series: E4_DECIMAL_INT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 小数×整数・小数÷整数",
  },
  {
    series: E4_FRACTION_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "4年 1より大きい分数",
  },
  /* 5年「数と計算」（背骨 docs/elementary_e5_number_design.md・2026-12-23） */
  {
    series: E5_DECIMAL_PLACE_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 整数と小数のしくみ",
  },
  {
    series: E5_DECIMAL_MULT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 小数のかけ算",
  },
  {
    series: E5_DECIMAL_DIV_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    topicGroup: "5年 小数のわり算",
    shortDescription: "5年 小数でわることの意味",
  },
  {
    series: E5_DECIMAL_DIV_ALGORITHM_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    topicGroup: "5年 小数のわり算",
    shortDescription: "5年 小数でわる筆算",
  },
  {
    series: E5_DECIMAL_DIV_PURE_DECIMAL_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    topicGroup: "5年 小数のわり算",
    shortDescription: "5年 1より小さい数でわる",
  },
  {
    series: E5_DECIMAL_DIV_REMAINDER_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    topicGroup: "5年 小数のわり算",
    shortDescription: "5年 あまりの小数点",
  },
  {
    series: E5_DECIMAL_DIV_ROUNDING_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    topicGroup: "5年 小数のわり算",
    shortDescription: "5年 商をがい数で表す",
  },
  {
    series: E5_EVEN_ODD_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 {偶数|ぐうすう}と{奇数|きすう}",
  },
  {
    series: E5_LCM_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 倍数と約数",
  },
  {
    series: E5_FRACTION_DECIMAL_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 分数と小数・整数の関係",
  },
  {
    series: E5_FRACTION_ADD_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "5年 分数のたし算とひき算（通分・約分）",
  },
  /* 6年「数と計算」（背骨 docs/elementary_e6_number_design.md・2026-12-23） */
  {
    series: E6_LETTERS_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "6年 文字と式",
  },
  {
    series: E6_FRACTION_INT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "6年 分数と整数のかけ算・わり算",
  },
  {
    series: E6_FRACTION_MULT_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "6年 分数のかけ算",
  },
  {
    series: E6_FRACTION_DIV_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "6年 分数のわり算",
  },
  {
    series: E6_FRACTION_TIMES_SERIES,
    subject: "elem_number",
    subjectLabel: "小学校算数 数と計算",
    shortDescription: "6年 分数の倍",
  },
  /* 1〜5年「図形」（背骨 docs/elementary_geometry_design.md・2026-12-23） */
  {
    series: E1_SHAPES_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "1年 かたち",
  },
  {
    series: E2_POLYGONS_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "2年 三角形と四角形",
  },
  {
    series: E2_BOX_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "2年 はこの形",
  },
  {
    series: E3_CIRCLE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "3年 円と球",
  },
  {
    series: E3_TRIANGLES_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "3年 三角形と角",
  },
  {
    series: E4_ANGLE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "4年 角の大きさ",
  },
  {
    series: E4_PARALLEL_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "4年 垂直・平行と四角形",
  },
  {
    series: E4_CUBOID_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "4年 直方体と立方体",
  },
  {
    series: E4_AREA_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "4年 面積",
  },
  {
    series: E5_VOLUME_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 直方体の体積",
  },
  {
    series: E5_POLYGON_ANGLE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 多角形の角の大きさの和",
  },
  {
    series: E5_CONGRUENT_FIGURES_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 合同な図形",
  },
  {
    series: E5_CIRCUMFERENCE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 円周の長さ",
  },
  {
    series: E5_REGULAR_POLYGON_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 正多角形",
  },
  {
    series: E5_PARALLELOGRAM_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 平行四辺形の面積",
  },
  {
    series: E5_TRIANGLE_AREA_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 三角形の面積",
  },
  {
    series: E5_TRAPEZOID_AREA_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 台形の面積",
  },
  {
    series: E5_PRISM_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "5年 角柱と円柱",
  },
  /* 6年「図形」（背骨 docs/elementary_geometry_design.md・2026-12-23） */
  {
    series: E6_SYMMETRY_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "6年 対しょうな図形",
  },
  {
    series: E6_SCALE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "6年 拡大図と縮図",
  },
  {
    series: E6_CIRCLE_AREA_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "6年 円の面積",
  },
  {
    series: E6_PRISM_VOLUME_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "6年 角柱と円柱の体積",
  },
  {
    series: E6_ESTIMATE_SERIES,
    subject: "elem_geo",
    subjectLabel: "小学校算数 図形",
    shortDescription: "6年 およその面積と体積",
  },
  /* 1〜3年「測定」（背骨 docs/elementary_data_measure_design.md・2026-12-23） */
  {
    series: E1_COMPARE_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "1年 くらべかた",
  },
  {
    series: E1_CLOCK_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "1年 とけい",
  },
  {
    series: E2_LENGTH_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "2年 長さの たんい",
  },
  {
    series: E2_VOLUME_UNIT_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "2年 水の かさ",
  },
  {
    series: E2_METER_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "2年 長い ものの 長さ",
  },
  {
    series: E2_TIME_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "2年 時こくと時間",
  },
  {
    series: E3_KM_WEIGHT_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "3年 重さと長い道のり",
  },
  {
    series: E3_TIME_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "3年 時間の計算",
  },
  /* 変化と関係 4〜6年（背骨 docs/elementary_relation_design.md・2026-12-23） */
  {
    series: E4_TIMES_COMPARE_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "4年 倍の見方",
  },
  {
    series: E4_CHANGE_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "4年 変わり方",
  },
  {
    series: E5_PROPORTION_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "5年 比例の入り口",
  },
  {
    series: E5_CHANGE2_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "5年 変わり方（2）",
  },
  {
    series: E5_PER_UNIT_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "5年 単位量あたりの大きさ",
  },
  {
    series: E5_SPEED_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "5年 速さ",
  },
  {
    series: RATIO_BASIC_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "5年 {割合|わりあい}",
  },
  {
    series: E6_RATIO_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "6年 比",
  },
  {
    series: E6_PROPORTION_INVERSE_SERIES,
    subject: "elem_measure",
    subjectLabel: "小学校算数 測定・変化と関係",
    shortDescription: "6年 比例と反比例",
  },
  /* データの活用 2〜6年（背骨 docs/elementary_data_measure_design.md・2026-12-23） */
  {
    series: E2_GRAPH_TABLE_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "2年 グラフとひょう",
  },
  {
    series: E3_BAR_GRAPH_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "3年 ぼうグラフと表",
  },
  {
    series: E4_LINE_GRAPH_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "4年 折れ線グラフと表",
  },
  {
    series: E5_MEAN_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "5年 平均",
  },
  {
    series: E5_RATIO_GRAPH_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "5年 帯グラフと円グラフ",
  },
  {
    series: E6_DATA_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "6年 データの調べ方",
  },
  {
    series: E6_COUNTING_SERIES,
    subject: "elem_data",
    subjectLabel: "小学校算数 データの活用",
    shortDescription: "6年 並べ方と組み合わせ方",
  },
  /* === 高校数学Ⅰ・A（数Ⅰ の章順 → 数A の章順）=== */
  /* 数Ⅰ: 数と式（池田『入門問題精講』第1章の節順。背骨 docs/numbers_expressions_series_design.md） */
  {
    series: NE_NUMBER_EXPANSION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "数の拡張と小数 — 有限小数・循環小数・無理数",
  },
  {
    series: NE_EXPONENT_LAW_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "指数法則と式の整理 — 指数は「かけ算した回数」",
  },
  {
    series: NE_EXPANSION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "式の展開 — 公式は分配法則の圧縮",
  },
  {
    series: NE_FACTORING_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "因数分解 — 展開の逆読みは探索になる",
  },
  {
    series: NE_LINEAR_INEQUALITY_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "1次不等式 — 向きまで面倒を見る",
  },
  {
    series: NE_QUAD_FACTOR_SOLVE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "2次方程式 — 積が0になる形へ",
  },
  {
    series: NE_COMPLETING_SQUARE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "平方完成と解の公式 — 基本形に帰着",
  },
  {
    series: NE_DISCRIMINANT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "数と式",
    shortDescription: "判別式 — 解を求めずに個数を読む",
  },
  /* 数Ⅰ: 関数と関数のグラフ（池田第2章。背骨 docs/functions_graphs_series_design.md） */
  {
    series: FG_FUNCTION_LINEAR_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "関数の対応と1次関数 — 傾き・切片・変域の端点",
  },
  {
    series: FG_QUAD_STANDARD_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "標準形と平行移動 — 頂点・軸・遅延の置き換え",
  },
  {
    series: FG_QUAD_GENERAL_GRAPH_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "一般形からグラフを読む — 平方完成→頂点",
  },
  {
    series: FG_QUAD_MINMAX_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "変域付き最大・最小 — 軸と窓の位置関係",
  },
  {
    series: FG_FUNCTION_NOTATION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "関数記号と図形応用 — 変域制約と最適化",
  },
  {
    series: FG_QUAD_THREE_FORMS_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "3つの形と方程式 — 切片・頂点・交点",
  },
  {
    series: FG_QUAD_INEQUALITY_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "2次不等式 — グラフの上／下で範囲を読む",
  },
  {
    series: FG_QUAD_PARAMETER_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "関数と関数のグラフ",
    shortDescription: "パラメータと文字定数 — 場合分けのスイッチ",
  },
  /* 数Ⅰ: 三角比（池田『入門問題精講』第3章。背骨 docs/trig_ratio_series_design.md） */
  {
    series: TR_TAN_RATIO_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription:
      "タンジェントと比 — 相似で運ぶ比に名前を付け、向きが変わっても辺を読む",
  },
  {
    series: TR_SINCOS_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "サイン・コサイン — 斜辺をものさしにした辺の読み",
  },
  {
    series: TR_SPECIAL_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "1つから残りと有名角 — 三平方と図形から比を生やす",
  },
  {
    series: TR_AREA_COSINE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "垂線で面積と余弦 — 直角でなくても辺と角がつながる",
  },
  {
    series: TR_OBTUSE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "鈍角への拡張 — 定義を単位円の座標に移す",
  },
  {
    series: TR_IDENTITY_RATIO_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "相互関係 — 1つと象限から残りが決まる",
  },
  {
    series: TR_COSINE_APP_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "面積と余弦の応用 — 3辺だけで面積へ",
  },
  {
    series: TR_SINE_LAW_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "三角比",
    shortDescription: "正弦定理と外接円 — 辺と対角を円で結ぶ",
  },
  /* 数A: 場合の数（池田『入門問題精講』第4章＝三角比の直後。
   * 背骨 docs/counting_series_design_fable.md・2026-08-01 裁定でここへ移動）。
   * 旧 algebra_perm_01 は系5（順列）に吸収済み（SERIES_REDIRECTS）。 */
  {
    series: COUNT_BASIC_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "数え上げの基本 — 規則を決めて書き並べる。辞書式・樹形図・後もどりしない規則で「もれなく、重複なく」へ",
  },
  {
    series: COUNT_PRODSUM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "積の法則と和の法則 — かけるか足すかは樹形図の形が決める。省略樹形図・場合分け・約数の個数まで",
  },
  {
    series: COUNT_SUBTRACT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "引き算で数える — 数えにくいものは残り・重なりに取り替えて引く。背番号・残った方・包除原理まで",
  },
  {
    series: COUNT_DIVIDE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "割り算で数える（重複度）— いったん区別して数え、均等なダブりの回数で割る。握手・対角線・3つ組まで",
  },
  {
    series: COUNT_PERM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "順列（減りながらかける）— 使ったものは使えない、が「減りながらかける」に。階乗・しばり・隣り合う・交互まで",
  },
  {
    series: COUNT_REPPERM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "重複順列（減らない枝）— 同じものを何度でも使えると「同じ数をかけ続ける」に。部屋割り・少なくとも1回・減る枝との対比まで",
  },
  {
    series: COUNT_COMB_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "組合せ — 「選ぶ」は「並べる」を並べ替えの数で割ったもの。選ぶ＝残す・少なくとも条件・図形の個数・対角線の再導出まで",
  },
  {
    series: COUNT_CIRCULAR_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "円順列 — 回して重なるなら同じ。割り算の道と固定の道・向かい合う・隣り合う・数珠（裏返し）・交互まで",
  },
  {
    series: COUNT_SAMEKIND_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "同じものを含む順列 — 仮の区別をつけて数え、同じもの同士の入れかわりで割る。塊・隣り合わない・左右の順序・組分けまで",
  },
  {
    series: COUNT_BIJECTION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "場合の数",
    shortDescription:
      "1対1の対応 — 過不足のない対応があれば個数は等しい。最短経路・図形の個数・重複組合せ（仕切り）まで単元の総仕上げ",
  },
  /* 数Ⅰ・A: 確率 */
  {
    series: PROB_DEF_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "確率の定義（均等な粒にたたき割る）— 起こりやすさが「同様に確からしい粒の個数の比」に。区別の原則・和の11通りの罠・じゃんけんまで",
  },
  {
    series: PROB_COUNT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "場合の数との合流（分母と分子は同じ基準）— 順列・組合せがそのまま確率の分母に。内訳の積・区別する／しないの交差検算・どの2つも隣り合わないまで",
  },
  {
    series: PROB_ADDSUB_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "足し算と引き算（排反と余事象）— 排反なら足す・全体は1。余事象と「少なくとも1つ」を1から引く近道・場合の数と確率の2つの道の交差検算まで",
  },
  {
    series: PROB_MULT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "かけ算（独立な試行——確率は面積で重なる）— 独立なら「ともに起こる」は縦×横の面積。確率つき樹形図・ちょうど1人・少なくとも1人の重ね技・戻さないと壊れる独立まで",
  },
  {
    series: PROB_REPEAT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "反復試行（1本の道の確率 × 道の本数）— 「ちょうど r 回」は組合せで道を数えてかける。以上／以下の和・初めて起こる・先に3勝の優勝の順番の制約まで",
  },
  {
    series: PROB_COND_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "条件つき確率（情報が全体を縮める）— 情報とは全体の取り替え。戻さない引きの条件つき確率・乗法定理・くじ引きの公平性・独立の判定まで",
  },
  {
    series: PROB_POSTERIOR_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "事後の確率（結果から、原因を問う）— 結果を新しい全体にして原因の道の割合を測る。時系列の逆転・機会が続く紛失・まれな原因の落とし穴・条件の向きの取り違えまで（ベイズの芽）",
  },
  {
    series: PROB_EXPECT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "確率",
    shortDescription:
      "期待値（確率を重みにした、未来の平均）— 1回ごとはバラバラでも、確率を重みに値を足せば「ならすと1回あたり」が1つの数に。組合せ・反復試行で作る確率・参加費と比べる判断・公平な賞金の逆算・負の得失点・ゲーム設計まで",
  },
  /* 数Ⅰ: 集合と論理（池田本 第6章・確率の直後。背骨 docs/set_logic_series_design_fable.md）
   * 旧 topicGroup「集合と命題」を本の章名「集合と論理」へ改名（C10）。
   * 旧 algebra_necsuf_01 は系6 実装時に吸収・リダイレクト。 */
  {
    series: SET_ELEMENT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "集合と部分集合（∈ と ⊂）— 判定基準の明確な『集まり』を列挙でつかみ、モノと集まりの階層のことば、○×対応で数える部分集合の個数まで",
  },
  {
    series: SET_OPERATION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "共通部分と和集合（∩ と ∪）— 『かつ』を重なり・『または』を合わせに翻訳し、両方込みの数え方、3 集合の組み替え、約数の共通部分＝最大公約数の約数まで",
  },
  {
    series: SET_COMPLEMENT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "補集合とド・モルガンの法則（「でない」は世界を裏返す）— 全体 U を決めて『でない』を数え、否定が ∩ と ∪ を入れ替える対称性を 2 つの道の一致から発見する",
  },
  {
    series: LOGIC_PROPOSITION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "命題と反例（「ならば」は一方通行）— たった 1 つの反例が命題を倒す真偽の非対称性、逆は必ずしも真ならず、2 乗に隠れる負の反例、2 変数の反例まで",
  },
  {
    series: LOGIC_CONTRAPOSITIVE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "逆・裏・対偶（否定してひっくり返す）— 境界を取りこぼさない条件の否定、かつ・またはのド・モルガン、逆と裏は互いに対偶、包含の逆転で対偶だけが真偽を保つ、対偶で判定しやすい方を選ぶまで",
  },
  {
    series: LOGIC_NECSUF_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "必要条件・十分条件（矢印の向きが名前を決める）— 内側＝十分（そうであれば OK）・外側＝必要（そうでなければダメ）、2 乗の必要条件、対偶で読む偶奇、必要十分は同じ集合、3 条件の連鎖まで",
  },
  {
    series: LOGIC_PROOF_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "集合と論理",
    shortDescription:
      "背理法（矛盾で倒す間接証明）— 偶奇や余りを式で組み、対偶で『2 乗が倍数ならもとも倍数』を示し、√3 の無理数性・四角形の内角・所持金の平均・有理数＋無理数まで、証明の関節を数値で採点する",
  },
  /* 旧 topicGroup「2 次関数」は「関数と関数のグラフ」へ吸収。
   * graph/vertex → 系列3、min → 系列4（SERIES_REDIRECTS）。
   * sum/prod は第2章に節がないためカタログから外すのみ（リダイレクトなし）。 */
  /* 数Ⅰ: データの分析（池田本 第7章・集合と論理の直後。背骨 docs/data_analysis_series_design.md）
   * 旧 algebra_mean_01 / stats_median_01 は系2、algebra_variance_01 は系6 に吸収・リダイレクト済み。 */
  {
    series: DATA_HISTOGRAM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "度数分布表とヒストグラム（区切ると分布の形が現れる）— 以上・未満の決めごと、階級の幅で山が動く、度数の合計＝総数の逆算、図から言えること・言えないこと、2 集団の合併まで",
  },
  {
    series: DATA_CENTER_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "代表値（平均・中央値・最頻値）— 「真ん中」が 3 つあるのはなぜか。ならす平均・順位で切る中央値・個数で決まる最頻値、極端な 1 つで平均だけが動く落とし穴、偶奇で変わる取り方、2 集団の合併まで",
  },
  {
    series: DATA_ASSUMED_MEAN_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "仮平均と階級値（ずらして計算する・代表で代用する）— 基準をずらしても平均は戻ってくる。ずれの合計が 0 になる理由、度数分布表からの代表値、代用がもたらす近似のずれ、表と仮平均の重ね技まで",
  },
  {
    series: DATA_QUARTILE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "四分位数と箱ひげ図（位置で切ると、広がりと偏りが見える）— 中央値をもう一度で切れ目を増やし、5 つの数に捨てても残る形。箱ひげ図の読み取り・逆算・読めないものの見きわめ・中央値が同じ 2 群の区別まで",
  },
  {
    series: DATA_OUTLIER_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "四分位範囲と外れ値（データ自身をものさしにする）— 真ん中半分の幅を物差しにして「飛び抜けている」を基準で言う。外れ値の判定と境界の設計、外れ値を除いても動かない中央値、範囲では見えない差まで",
  },
  {
    series: DATA_VARIANCE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "分散と標準偏差（消える散らばりを 2 乗で救い出す）— 平均からのずれは足すと必ず 0 になる。2 乗して救い、平方根で単位を戻す。欠測の逆算・平均が同じ 2 群の比較・四分位範囲では見えない差まで",
  },
  {
    series: DATA_CORRELATION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "相関係数（測り方によらない関係の強さ）— ずれの積で向きを見て、標準偏差で割って単位を消す。共分散が単位で変わる落とし穴、r がちょうど 0 でも関係はある、外れ値 1 つで r が変わるまで",
  },
  {
    series: DATA_TRANSFORM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "データの値の変化（要約の数は、それぞれ違う変わり方をする）— 全員に同じだけ加えても散らばりは動かず、単位を取り替えると分散だけが 2 乗で応える。逆算・複合変換・相関係数の不変性・標準化（偏差値の芽）まで",
  },
  {
    series: DATA_HYPOTHESIS_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "データの分析",
    shortDescription:
      "仮説検定の考え方（背理法の確率版）— 主張を否定した世界で、この出来事がどれくらいあり得ないかを測る。基準を下回る回数の設計、組合せで作る確率、裾の確率、否定できない ≠ 正しいまで",
  },
  /* 数A: 図形の性質（池田本 第8章・データの分析の直後。背骨 docs/geometry_series_design_fable.md） */
  {
    series: GEO_BISECTOR_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "角の二等分線と比（角の情報が辺の比に翻訳される）— 平行線が比を運ぶ入口から、内角・外角の二等分線、内分と外分の組み合わせ、面積比への乗り換えまで",
  },
  {
    series: GEO_CEVA_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "チェバの定理（一周の不変量）— 面積比＝底辺の比の部品から、寄り道して一周すると比の積が 1 に戻る縛りへ。交わるための条件の逆算、面積で隠された比、中線と角の二等分線が必ず 1 点で交わる証明まで",
  },
  {
    series: GEO_MENELAUS_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "メネラウスの定理（横切る直線も同じ一周）— 分点が辺の外へはみ出しても式は変わらない。一直線に並ぶ条件の逆算、三角形と直線の選び方、チェバとの二段構え、重心 2:1 の導出、面積比への総合まで",
  },
  {
    series: GEO_CENTERS_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "三角形の五心（『等しい距離』の言い換えが心を生む）— 外心の等距離と中心角 2 倍、内心の角、二等分線の性質を 2 回乗り換える AI:ID、重心 2:1 と実長、外心と内心の角の見比べまで",
  },
  {
    series: GEO_INSCRIBED_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "円周角と中心角（角を決めるのは点ではなく弧）— 中心角の半分・2 倍の往復、角の引っ越し、直径の直角、優弧と劣弧の取り違え、弧を一周たどる角追跡、共円判定と外心との再会まで",
  },
  {
    series: GEO_CYCLIC_TANGENT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "内接四角形と接弦定理（対角は弧を分担して一周する）— 対角の和 180°・外角＝内対角・内接の逆条件、頂点を接点まで滑らせた極限としての接弦定理、直径との重ね技、2 円を渡す共通接線まで",
  },
  {
    series: GEO_POWER_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "図形の性質",
    shortDescription:
      "方べきの定理（点と円の間に潜む積の不変量）— 2 弦の積の保存、逆算の 2 次方程式、外部の点と「かけるのは P からの距離」、接線の平方、2 円の等しい接線、相似との交差検算、二等分線＋方べき＋メネラウスの章の総決算まで",
  },
  /* 数A: 整数の性質（池田本 第9章・図形の性質の直後。背骨 docs/integer_series_design.md）
   * 旧 algebra_divisor_01 は系列3（素因数分解と約数の設計図）へ吸収済（SERIES_REDIRECTS）。 */
  {
    series: INT_DIVISIBLE_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "倍数の判定条件（割り切れる分を切り離す）— 下の位を見る型と各位の数の和を見る型が 1 つの切り分けから生まれる。逆に数字を作る、条件を重ねる、9 桁の数を暗算で判定するまで",
  },
  {
    series: INT_PRIME_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "素数（それ以上分けられない数）— 分けるたびに数は小さくなるから分解は必ず止まる。最小の素因数、判定を打ち切れる折り返し点、ふるい、素数を作る式が外れる瞬間、素数が尽きないことまで",
  },
  {
    series: INT_FACTORIZATION_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "素因数分解と約数の設計図（約数＝在庫棚から段ごとに何個ずつ取り出すかの選び方）— 指数を読む、約数の個数と総和、個数から数を逆に設計する、平方数・立方数への作りかえ、条件つきの約数の数え上げまで",
  },
  {
    series: INT_GCD_LCM_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "最大公約数・最小公倍数と互いに素（1 枚の在庫表を、少ないほうで読むか多いほうで読むか）— 重なりが最大公約数・合わせた全体が最小公倍数、積との関係、重なりから逆に絞る、互いに素、タイルの敷きつめまで",
  },
  {
    series: INT_REMAINDER_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "割り算の基本式と、余りによる分類（無限の整数が有限個の箱に入る）— 商と余りが 1 通りに決まる約束、負の数の余り、余りから割る数を逆算、余りで場合分けする証明、対偶との合流、大きな累乗の余りと周期まで",
  },
  {
    series: INT_EUCLID_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "ユークリッドの互除法（答えを変えない置きかえをくり返すと必ず止まる）— はんぱを次のものさしにする、余りが小さくなり続けるから必ず終わる、素因数分解が歯が立たない 2 数、なぜ答えが変わらないか、式を下から逆にたどるまで",
  },
  {
    series: INT_LINEAR_DIO_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "一次不定方程式（解の存在も全体も、2 つの係数の最大公約数が決める）— 格子点を探す、右辺を倍にする、互除法を逆にたどって特殊解を作る、跳ぶ幅は相手側の係数、解が 1 つもない直線、範囲つきの個数と文章題まで",
  },
  {
    series: INT_CRT_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "余りの条件から数を決める（2 つの箱の重なりが、また 1 つの箱になる）— 書き出しで重なりを探す、遠すぎるときは不定方程式へ翻訳、間かくは最小公倍数、条件が 3 本、重なりが存在しない場合、余りが揃った特別な近道まで",
  },
  {
    series: INT_GENERAL_DIO_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "一般の不定方程式（無限の候補を有限に絞って、1 つずつ確かめる）— 積の形は約数が候補を閉じ込める、因数分解で積の形を作る、積が作れないときは大小で絞る、負の約数の数え落とし、絞り込みは必要条件にすぎないこと、単位分数の分け前まで",
  },
  {
    series: INT_BASE_N_SERIES,
    subject: "secondary",
    subjectLabel: "高校数学Ⅰ・A",
    topicGroup: "整数の性質",
    shortDescription:
      "n 進法（束ね方を決めて、余りを並べる）— 数そのものと書き表し方は別のもの。重みで読む・割って余りを下から並べる・n でくり上がるたし算・桁数・底の逆算・2 進から 8 進へ区切って移る・分銅と 2 進法まで",
  },
  /* 中学校数学 — 代数の鎖（体系数学1 の章順。背骨 docs/middle_signed_numbers_design.md） */
  {
    series: MA_SIGNED_NUMBER_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "正の数と負の数",
    shortDescription:
      "符号のついた数（0 を基準に見直す）— 小学校の 0 と数直線から出発。温度・東西・平均点との違いを符号で表し、絶対値と大小まで",
  },
  {
    series: MA_SIGNED_ADDSUB_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "正の数と負の数",
    shortDescription:
      "正負の数の加法と減法（ひく＝向きを変えてたす）— 数直線の上の移動として、同じ符号・ちがう符号の和、負の数をひくと大きくなる理由、項の並びまで",
  },
  {
    series: MA_SIGNED_MULDIV_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "正の数と負の数",
    shortDescription:
      "正負の数の乗法と除法（負×負はなぜ正か）— 速さ×時間で東西の移動を見直し、符号のきまりを場面から導く。累乗・逆数・基準との違いから平均まで",
  },
  {
    series: MA_SIGNED_FOUR_OPS_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "正の数と負の数",
    shortDescription:
      "四則の混じった計算と分配法則（式は項の和）— 計算の順序・かっこ・分配法則を「項」の見方でまとめる。わり算はどこまで配れるか、負の数の魔方陣まで。素因数分解は高校数学の「素数」「素因数分解と約数の設計図」の前半を歩く",
  },
  {
    series: MA_EXPR_NOTATION_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "式の計算",
    shortDescription:
      "文字式の表し方（変わる数の位置に文字を置く）— マッチ棒の本数から式を作り、× や ÷ をはぶく約束、割引きや速さを文字で表すまで",
  },
  {
    series: MA_EXPR_POLYNOMIAL_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "式の計算",
    shortDescription:
      "多項式の加法と減法（同類項は分配法則の逆読み）— 係数を符号ごと読み、まとめられる項とまとめられない項を見分ける。多項式をひくとき全部の符号が変わる理由まで",
  },
  {
    series: MA_EXPR_MONOMIAL_VALUE_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "式の計算",
    shortDescription:
      "単項式の乗法・除法と式の値（簡単にしてから入れる）— 負の数を入れるときのかっこ、文字のままの乗除、先に式を整えると計算が軽くなる理由まで",
  },
  {
    series: MA_EXPR_EXPLAIN_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "式の計算",
    shortDescription:
      "文字式で説明する（例ではなく文字で言い切る）— 連続する整数の和、偶数と奇数、位の数、道の長さ、数当てゲームのしかけを文字で説明する。例で確かめた予想が外れる場面も",
  },
  {
    series: MA_EQ_BALANCE_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "方程式",
    shortDescription:
      "等式の性質と方程式の解（式の値を逆にたどる）— 天びんから等式の性質へ。表で探せない解、両辺に文字がある式、両辺を x でわると解が消える理由まで",
  },
  {
    series: MA_EQ_LINEAR_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "方程式",
    shortDescription:
      "1次方程式の解き方（移項は等式の性質の省略）— 移項・かっこ・分母をはらう・小数・比例式。等号のない式で分母をはらうと何が起きるかまで",
  },
  {
    series: MA_EQ_LINEAR_APPLY_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "方程式",
    shortDescription:
      "1次方程式の利用（1 つの量を 2 通りに表す）— 代金・過不足・追いつく速さ・食塩水・比・年齢。解が場面に合うかの確かめまで",
  },
  {
    series: MA_EQ_SIMUL_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "方程式",
    shortDescription:
      "連立方程式（片方を消して 1 元に帰着）— 解の表・代入法・加減法・係数をそろえる・y について解く・A=B=C の形まで",
  },
  {
    series: MA_EQ_SIMUL_APPLY_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "方程式",
    shortDescription:
      "連立方程式の利用（等しい関係を 2 つ見つける）— 個数と代金・速さ・食塩水・増減の割合（何を文字に置くか）・3 元・位の数まで。続く第4章 不等式は高校数学の「1次不等式（向きまで面倒を見る）」を歩く",
  },
  {
    series: MA_FN_PROPORTION_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "1次関数",
    shortDescription:
      "関数と比例（商がいつも同じ）— 表から式へ、負の数への拡張、座標と対称な点、比例定数が負のとき「ともに増える」が崩れる理由まで",
  },
  {
    series: MA_FN_INVERSE_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "1次関数",
    shortDescription:
      "反比例（積がいつも同じ）— 長方形の縦と横から式へ、負の数、比例定数が負のときの増え方、変化の割合が一定でないこと、比例との交点まで",
  },
  {
    series: MA_FN_LINEAR_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "1次関数",
    shortDescription:
      "1次関数と変化の割合（倍は崩れても増え方は残る）— 変化の割合・傾きと切片・グラフ・2 点から式を求める（連立方程式との合流）・値域の端が入れかわる場合まで",
  },
  {
    series: MA_FN_EQUATION_GRAPH_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "1次関数",
    shortDescription:
      "方程式のグラフ（解の集まりは直線）— 軸に平行な直線、連立方程式の解＝2 直線の交点、方眼に乗らない交点は式で求める、平行な 2 直線と解のない連立方程式まで",
  },
  {
    series: MA_FN_LINEAR_APPLY_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "1次関数",
    shortDescription:
      "1次関数の利用（折れ線は直線のつなぎ合わせ）— 水そう・休みながら歩く・追いつく・動点と面積・3 直線の三角形・中点・面積を 2 等分する直線・料金プランまで",
  },
  {
    series: MA_EXPR_APPLY_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "式の計算（展開・因数分解）",
    shortDescription:
      "式の計算の利用（基準からのずれで見る）— 前に高校の「式の展開」「因数分解」を歩く。51×49・98²・85²−15² の速算、十の位が同じ 2 けたの積、和と積から x²+y²、規模で筆算が届かない差まで",
  },
  {
    series: MA_SQRT_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "平方根",
    shortDescription:
      "平方根（2 乗すると a になる数）— 面積から正方形の 1 辺へ、平方根は 2 つ、書き切れない長さを 2 乗ではさむ、大小と整数の個数、対角線の正方形まで",
  },
  {
    series: MA_SQRT_MULDIV_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "平方根",
    shortDescription:
      "根号を含む式の乗法と除法（2 乗して確かめる）— √a√b=√ab、平方数を外へ出す・中へ入れる、分母の有理化、√(1512n) が自然数になる最小の n まで",
  },
  {
    series: MA_SQRT_ADDSUB_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "平方根",
    shortDescription:
      "根号を含む式の加法と減法（根号を 1 つの文字と見る）— √9+√16≠√25、同類項としてまとめる、展開・分母の有理化(2)・式の値、√11 の小数部分を式のまま持つまで。このあと高校の「数の拡張と小数」（循環小数・無理数）へ",
  },
  {
    series: MA_QUAD_EQ_APPLY_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "2次方程式",
    shortDescription:
      "2次方程式の利用（どちらの解を残すか）— 前に高校の「2次方程式（積が0になる形へ）」「平方完成と解の公式」「判別式」を歩く。数・図形・箱・道幅・動点で、捨てる解と 2 つとも残る解、根号を含む答えまで",
  },
  {
    series: MA_QUAD_FN_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "関数 y=ax²",
    shortDescription:
      "関数 y=ax²（y÷x² がいつも同じ数）— 斜面を転がる球の表から式へ、負の x と負の a、グラフの対称、円の面積と半径の倍率、制動距離まで",
  },
  {
    series: MA_QUAD_CHANGE_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "関数 y=ax²",
    shortDescription:
      "y=ax² の値の変化（x=0 で折り返す）— 定義域が 0 をまたぐときの最小値、a<0 の最大値、値域から定義域の端、変化の割合が一定でないこと、1次関数との合流まで",
  },
  {
    series: MA_QUAD_LINE_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "関数 y=ax²",
    shortDescription:
      "放物線と直線（交点は 2 次方程式の解）— 交点の座標、接する直線、三角形の面積、等積変形、面積を 2 等分する直線まで",
  },
  {
    series: MA_RELFREQ_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "データの活用",
    shortDescription:
      "相対度数（全体を 1 とみてそろえる）— 前に高校の「度数分布表とヒストグラム」を歩く。人数のちがう集団を割合で比べる、累積度数・累積相対度数、実験の相対度数から確率へ。このあと「代表値」「四分位数と箱ひげ図」へ",
  },
  {
    series: MA_SAMPLING_SERIES,
    subject: "middle",
    subjectLabel: "中学校数学",
    topicGroup: "確率と標本調査",
    shortDescription:
      "標本調査（一部の割合から全体を見積もる）— 前に高校の「数え上げの基本」「積の法則と和の法則」「順列」「組合せ」「確率の定義」「場合の数との合流」「足し算と引き算（排反と余事象）」を歩く。袋の玉・印をつけた魚・標本平均・部ごとの標本を人数で合わせる見積もり、自分で混ぜて数を見積もるまで",
  },
  {
    series: MG_MOVE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "平面図形",
    shortDescription:
      "平面図形の基礎と移動（動かしても変わらないもの）— ずらす・回す・裏返す。長さと角は変わらない。裏返しを 2 回つなぐと、ずらしや回転に化ける",
  },
  {
    series: MG_CONSTRUCTION_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "平面図形",
    shortDescription:
      "作図（等しい距離の集まり）— 垂直二等分線は 2 点から、角の二等分線は 2 辺から等しい距離の点の集まり。手順が正しい理由を値で確かめる",
  },
  {
    series: MG_SECTOR_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "平面図形",
    shortDescription:
      "おうぎ形の弧と面積（円の何分のいくつ）— 弧も面積も中心角の割合で決まる。中心角がわからなくても S＝½ℓr。正方形のまわりを回る円の中心の道のりまで",
  },
  {
    series: MG_SPACE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "空間図形",
    shortDescription:
      "空間の位置関係と立体の見方（平行でも交わりもしない 2 直線）— ねじれの位置、展開図、回転体と切り口、正多面体の頂点と辺をつながり方から数える",
  },
  {
    series: MG_SOLID_MEASURE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "空間図形",
    shortDescription:
      "立体の表面積と体積（錐はなぜ 1/3）— 柱から錐へ、そして球へ。円錐の表面積（側面はおうぎ形）、回転体、立方体の角を切り落とした立体まで",
  },
  {
    series: MG_ANGLES_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "図形の性質と合同",
    shortDescription:
      "平行線と角・多角形の角（180° を平行線から導く）— 対頂角・同位角・錯角、補助線、多角形の内角の和、辺の数によらない外角の和 360°",
  },
  {
    series: MG_CONGRUENCE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "図形の性質と合同",
    shortDescription:
      "三角形の合同と証明のしくみ（3 つで形が決まる）— 合同条件と、決まらない組。「対応するから等しい」を証明の道具にする。2 つの正三角形がつくる角まで",
  },
  {
    series: MG_ISOSCELES_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三角形と四角形",
    shortDescription:
      "二等辺三角形と直角三角形（定義から定理を生やす）— 底角、頂角の二等分線、逆と反例、直角三角形の合同条件、三角形の辺の長さの条件",
  },
  {
    series: MG_PARALLELOGRAM_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三角形と四角形",
    shortDescription:
      "平行四辺形と特別な四角形（性質を逆に読むと条件になる）— 対辺・対角・対角線、平行四辺形になるための条件、逆が崩れる等脚台形、長方形・ひし形・正方形",
  },
  {
    series: MG_EQUAL_AREA_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三角形と四角形",
    shortDescription:
      "平行線と面積（等積変形）— 頂点を平行線の上ですべらせても面積は変わらない。四角形を三角形に直し、面積を 2 等分する",
  },
  {
    series: MG_SIMILAR_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "相似",
    shortDescription:
      "相似な図形と相似条件（等しいを比が等しいにゆるめる）— 相似比、3 つの相似条件、直角三角形に隠れた相似。このあとに高校の「タンジェントと比」",
  },
  {
    series: MG_PARALLEL_RATIO_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "相似",
    shortDescription:
      "平行線と線分の比・中点連結定理（平行線は比を運ぶ）— 三角形・台形・平行四辺形の中の比、中点連結定理。このあと高校の「角の二等分線と比」「三角形の五心」（重心）へ",
  },
  {
    series: MG_AREA_RATIO_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "相似",
    shortDescription:
      "相似な図形の面積比と体積比（2 乗と 3 乗）— 相似比から面積・表面積・体積へ。高さが同じなら面積比は底辺の比。このあと高校の「チェバの定理」「メネラウスの定理」へ",
  },
  {
    series: MG_SIMILAR_APPLY_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "相似",
    shortDescription:
      "相似の利用（届かない長さに届く）— 地図の縮尺、床の鏡、小さな穴の箱、腕の先の定規、川幅。手の届く所に相似な小さい図形を作って測る",
  },
  {
    series: MG_INSCRIBED_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "円",
    shortDescription:
      "円周角の定理（なぜ中心角の半分か）— 二等辺三角形と外角から見つける。半円の円周角、弧と円周角、定理の逆。このあと高校の「円周角と中心角」「内接四角形と接弦定理」へ",
  },
  {
    series: MG_TANGENT_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "円",
    shortDescription:
      "円の接線と2つの円（接線は半径に垂直）— 接線の長さは等しい、内接円、2 つの円の位置関係と共通接線。このあと高校の「三角形の五心」「方べきの定理」へ",
  },
  {
    series: MG_PYTHAGORAS_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三平方の定理",
    shortDescription:
      "三平方の定理（a²＋b²＝c²）— 方眼の正方形の面積から見つけ、2 通りに証明する。根号の残る長さ、定理の逆、斜辺がどれかわからない三角形",
  },
  {
    series: MG_PYTHAGORAS_PLANE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三平方の定理",
    shortDescription:
      "三平方の定理と平面図形（垂線 1 本で直角三角形を見つける）— 正三角形の高さ、座標の距離、円の弦と接線、特別な直角三角形、一般の三角形の高さ",
  },
  {
    series: MG_PYTHAGORAS_SPACE_SERIES,
    subject: "middle_geo",
    subjectLabel: "中学校数学 幾何編",
    topicGroup: "三平方の定理",
    shortDescription:
      "三平方の定理と空間図形（直角三角形を 2 回つなぐ）— 直方体の対角線、錐の高さと体積、展開図の最短距離、球の切り口、正四面体の高さ",
  },
  /* 中学校数学（初期の試作）はすべて置き換え済み：middle_simul_01 → 系列12、middle_pythagorean_01 → 幾何 系列45、middle_combination_01 → 高校 組合せ（SERIES_REDIRECTS） */
  /* === 高校数学Ⅱ・B（数Ⅱ の章順 → 数B の章順）=== */
  /* 数Ⅱ: 式と証明（池田本 第1章・数Ⅱ の先頭。背骨 docs/proof_series_design.md） */
  {
    series: PROOF_CUBIC_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "3次式の展開と因数分解（公式は分配のあと）— 2 乗の結果にもう 1 段ぶん分配すると 3 乗が出る。符号を反転して差の公式、中間が対で消えて 3 乗の和・差、共通因数を外す 2 段構え、因数定理との交差検算まで",
  },
  {
    series: PROOF_BINOMIAL_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "二項定理（係数は、選び方の数）— 展開の係数は「どのかっこからうしろを取り出すか」の選び方の数。書き出す道から数える道へ、符号と係数の 2 部品、ほしい 1 項だけの取り出し、定数項さがし、パスカルの三角形まで",
  },
  {
    series: PROOF_DIVISION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "整式の割り算と除法の基本式（終わりの合図をさがす）— 整数の「余りは割る数より小さい」が、式では「次数が低い」に引っ越す。筆算・欠けた次数・割られる式と割る式の逆算・割り切れる条件・余りの次数の上限・1 点で覗く道まで",
  },
  {
    series: PROOF_IDENTITY_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "恒等式と係数比較（すべての値の約束を、有限で確かめる）— 1 点だけの約束と、すべての点の約束は住所が違う。係数をくらべる道、値を入れる速い道とその落とし穴、割り算を恒等式として立てる、部分分数分解まで",
  },
  {
    series: PROOF_RATIONAL_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "分数式（約分・通分は、式になっても通じる）— 上下をかけ算の形に直せば小学校の作法がそのまま通じる。乗除・通分・引くと簡単になる場面・約分の逆読み・部分分数・となりが消える和まで",
  },
  {
    series: PROOF_EQUALITY_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "等式の証明（道は 3 つ、向きは 1 つ）— 片方だけを変形する道・両方を第 3 の形へ運ぶ道・へだたりを 0 にする道。条件 1 本で文字が 1 つ減ること、比は共通の値に k と名前をつけること、そして「結論から出発してはいけない」理由まで",
  },
  {
    series: PROOF_INEQUALITY_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "不等式の証明（大小を、へだたりの符号に持ち替える）— 条件が符号を決める型、平方が床をつくる型、判別式との交差検算、両辺 0 以上なら 2 乗して比べる型、近似では決まらない大小、そして反例で倒す型まで",
  },
  {
    series: PROOF_AM_GM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "式と証明",
    shortDescription:
      "相加平均・相乗平均（等号が成立する場所が、いちばんを指す）— 和を保つならし方と積を保つならし方の大小。差が平方になる理由、積が定数なら和の最小、切り分け方を自分で決める、等号が変域の外に落ちる山場、周が一定なら正方形まで",
  },
  /* 数Ⅱ: 複素数と方程式（式と証明の後・図形と方程式の前） */
  {
    series: ADV_COMPLEX_NEW_NUMBER_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "複素数と方程式",
    shortDescription: "新しい数を作る — i² = -1 を約束して、複素数 a + bi の四則演算と等式・共役へ",
  },
  {
    series: ADV_COMPLEX_QUADRATIC_SOLUTIONS_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "複素数と方程式",
    shortDescription: "2 次方程式の実数解 — 判別式 D = b² − 4ac の符号で実数解・重解・虚数解の 3 場面を見抜く",
  },
  {
    series: ADV_COMPLEX_FACTORIZATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "複素数と方程式",
    shortDescription: "2 次方程式の解と因数分解 — ax² + bx + c = a(x − α)(x − β) と解と係数の関係",
  },
  {
    series: ADV_COMPLEX_ROOT_COEFFICIENT_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "複素数と方程式",
    shortDescription: "解と係数の関係 — 解を出さずに対称式・逆向き・パラメータ問題まで",
  },
  {
    series: ADV_REMAINDER_THEOREM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "複素数と方程式",
    shortDescription:
      "剰余の定理・因数定理 — 割り算せずに $1$ 点の代入で余りや因数を見抜く",
  },
  /* 数Ⅱ: 図形と方程式（入口から順に） */
  {
    series: ADV_NUMBER_LINE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "数直線上の点 — 距離・中点・内分・外分。単元の入口",
  },
  {
    series: ADV_LINE_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "直線の方程式を読む — 傾き・切片・中点・垂直",
  },
  {
    series: ADV_POINT_LINE_DISTANCE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "点と直線の距離 — 図形と方程式の中核公式",
  },
  {
    series: ADV_CIRCLE_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "円の方程式 — 標準形・一般形・平方完成",
  },
  {
    series: ADV_CIRCLE_LINE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "円と直線の位置関係 — 共有点 0/1/2 を距離 d で見抜く",
  },
  {
    series: ADV_CIRCLE_TANGENT_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "円の接線の公式 ax + by = r² — xx + yy = r² の片方を a, b に",
  },
  {
    series: ADV_BUNDLE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "束の考え方 L₁ + k L₂ = 0 — 交点を求めずに通る直線・円を作る",
  },
  {
    series: ADV_LOCUS_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "軌跡 — 距離条件を式に翻訳すれば、円・直線・放物線が現れる",
  },
  {
    series: ADV_PARAMETRIC_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "媒介変数表示 — y = f(x) の枠を超えて、動く点を t を経由して記述する",
  },
  {
    series: ADV_REGION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "領域 — 等式が境界線、不等号は『どちら側の広がり』を選ぶ",
  },
  {
    series: ADV_LINEAR_PROGRAMMING_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "図形と方程式",
    shortDescription: "不等式と領域 — 等高線を動かして、領域上の最大最小を見抜く",
  },
  /* 数Ⅱ: 三角関数 */
  {
    series: TRIG_GENERAL_ANGLE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "一般角と三角関数の値 — 単位円の座標で sin・cos・tan を読む。鈍角・1回転超え・負の角・周期まで",
  },
  {
    series: TRIG_RADIAN_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "弧度法 — 角を弧の長さで測る。度との換算（180°=π）から、ラジアンで三角関数を読むまで",
  },
  {
    series: TRIG_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "三角方程式 — 値から角を逆に求める。単位円の逆読み・範囲で解を絞る・不等式（点→弧）まで",
  },
  {
    series: TRIG_IDENTITY_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "相互関係 — sin²θ+cos²θ=1 が 3 つの関数を縛る。1 つの値と象限から残りを決め、対称式・方程式まで",
  },
  {
    series: TRIG_GRAPH_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "グラフ — 円運動を開くと波になる。振幅・周期・位相・上下の 4 つのつまみと、tan の漸近線まで",
  },
  {
    series: TRIG_PROPERTY_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "性質 — −θ・π±θ・π/2−θ を単位円の折り返しで読み替える。覚える公式ゼロで無限の角を第 1 象限へ",
  },
  {
    series: TRIG_ADDITION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "加法定理 — 表に無い角を既知の角の和に分解して作る。バラす・畳む・2 直線のなす角まで",
  },
  {
    series: TRIG_DOUBLE_HALF_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "2倍角・半角 — 加法定理の特殊化と逆読みで公式を生やす。cos2θ の 3 つの顔・次数下げ・倍角方程式まで",
  },
  {
    series: TRIG_COMPOSITION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "三角関数",
    shortDescription:
      "合成 — a sinθ + b cosθ を 1 つの波に。点 (a,b) の長さと向きが振幅と位相。方程式・最大最小まで",
  },
  /* 数Ⅱ: 指数関数・対数関数（背骨 docs/exp_log_series_design.md）
   * 系列1〜9 実装済。旧 algebra2_exp_01 / algebra2_log_01 は SERIES_REDIRECTS へ。 */
  {
    series: XEL_EXP_EXTEND_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "指数の拡張 — 法則をコンパスに 0乗・マイナス乗・分数乗へ。同類項の注意まで",
  },
  {
    series: XEL_EXP_GRAPH_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "指数関数のグラフ — 底が向きを決める。大小比較・変域の最大最小まで",
  },
  {
    series: XEL_EXP_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "指数方程式・不等式 — 底をそろえて指数を比べる。0<a<1 で向き反転",
  },
  {
    series: XEL_EXP_QUADRATIC_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "指数の置き換え — t=a^x で2次に帰着。t>0 と変域の翻訳",
  },
  {
    series: XEL_LOG_DEF_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "対数の定義と値 — a^x=M の x に名前。真数条件・分数底・逆向き",
  },
  {
    series: XEL_LOG_LAWS_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "対数法則と底の変換 — 指数法則の逆読み。底をそろえる道具",
  },
  {
    series: XEL_LOG_GRAPH_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "対数関数のグラフ — y=a^x を y=x で折り返す。単調性と変域の最大最小",
  },
  {
    series: XEL_LOG_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "対数方程式・不等式 — 真数条件で解を裁く。0<a<1 で向き反転",
  },
  {
    series: XEL_COMMON_LOG_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "指数関数・対数関数",
    shortDescription:
      "常用対数と桁数 — 累乗を肩の上の世界へ。桁数・最高位・仮数の規則",
  },
  /* 数Ⅱ: 微分・積分（背骨 docs/calculus_series_design.md・池田本第6章の節順）
   * 旧 algebra2_diff_01「微分の入り口」は系列2（導関数）へ吸収予定。
   * 系列2 を実装したタイミングで SERIES_REDIRECTS に登録する。 */
  {
    series: CALC_RATE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "平均から瞬間へ — 2 点を比べる量だった変わり方が、幅を 0 に縮めると 1 点の性質になる",
  },
  {
    series: CALC_DERIVATIVE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "導関数 — 点ごとの答えを 1 本の式に昇格させる。公式は分配とくり返しの記録",
  },
  {
    series: CALC_TANGENT_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "接線 — 接点は「通る点」と「傾き」を同時に決める。曲線外からは接点を文字で置く",
  },
  {
    series: CALC_INCREASE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "増減とグラフ — 値を捨てて符号だけ残すと形が見える。傾き 0 は折り返しの候補",
  },
  {
    series: CALC_EXTREMUM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "変域つき最大最小 — 山のてっぺんは一番高い場所とは限らない。候補は極値と端点",
  },
  {
    series: CALC_EQUATION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "方程式と不等式 — 解かずに解の個数を読む。定数分離で動く水平線に翻訳する",
  },
  {
    series: CALC_INDEFINITE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "不定積分 — 微分を巻き戻す。逆演算は定数を 1 つだけ取り戻せない",
  },
  {
    series: CALC_DEFINITE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "定積分 — 差を取ると、分からなかった定数が打ち消える。連結・入れかえ・対称",
  },
  {
    series: CALC_AREA_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "定積分と面積 — 面積の変化率は切り口の長さ。傾きの道具が面積を計算する",
  },
  {
    series: CALC_AREA_APP_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "面積の応用 — 上下が入れかわるとき。定積分は符号つき、面積は符号なし",
  },
  {
    series: CALC_FUND_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "微分・積分",
    shortDescription:
      "定積分で表された関数 — 積分してから微分すると元に戻る。単元の要石",
  },
  /* 数B: 数列（池田本 第7章・背骨 docs/sequence_series_design.md・全12系列）
   * 旧プロトタイプ4本（等差/等比の n 項目・和）は 1:1 で吸収し、
   * 吸収先の系列を実装したタイミングで SERIES_REDIRECTS に登録する（D5）。 */
  {
    series: SEQ_ARITH_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "等差数列と一般項（遠くへ跳ぶ式をつくる）— 足す回数は番号より 1 つ少ない、逆読みで「第何項か」、離れた 2 項から公差、初めて符号が変わる場所まで",
  },
  {
    series: SEQ_ARITH_SUM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "等差数列の和（ひっくり返して重ねる）— 両端から寄せるとどの組も同じ和になる理由、項数の数え違い、和が最大になる場所、倍数の総和まで",
  },
  {
    series: SEQ_GEO_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "等比数列と一般項（足す回数を、かける回数に張り替える）— 公比が負のときの符号、条件から公比を決める、指数の増え方の速さまで",
  },
  {
    series: SEQ_GEO_SUM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "等比数列の和（ずらして引く）— 公比倍すると 1 つ先の自分になる、公比 1 では公式が使えない、(等差)×(等比) の和まで",
  },
  {
    series: SEQ_SIGMA_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "シグマ記号と和の公式（長い足し算を畳む）— 解凍すれば既知の和、分けられる・定数は前へ、積には分配できない、格子点の数え上げまで",
  },
  {
    series: SEQ_DIFF_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "階差数列（となりとの差から、もとの列へ戻る）— 足し戻す個数は 1 つ少ない、最初の項での確認、階差の符号が増減を決める、微分との対応まで",
  },
  {
    series: SEQ_TELESCOPE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "いろいろな数列の和（差の形に書き直す）— となりの差にできれば両端だけが残る、部分分数分解、2 乗の和を自分で導く、書けない列もあることまで",
  },
  {
    series: SEQ_SN_AN_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "和と一般項の関係（累計から増分を復元する）— 差をとるには 1 つ前が要る、だから最初の 1 つだけが例外になる。1 つの式か、無数の式か",
  },
  {
    series: SEQ_GROUP_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "群数列（住所・通し番号・中身を分ける）— 数えるときは値を忘れ、値を出すときは番号だけを使う。仕切り方が変わると勘定も変わる",
  },
  {
    series: SEQ_RECUR_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "漸化式（となりとの関係だけで列が決まる）— 解けなくても項は順に決まる、等差型・等比型・階差型の 3 つに帰着する",
  },
  {
    series: SEQ_RECUR_LINEAR_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "1 次の漸化式（1 つ下の型へ降りる）— ある数を引くと等比になる、その数は方程式が教える。覚えるのは降り方だけ",
  },
  {
    series: SEQ_INDUCTION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "数列",
    shortDescription:
      "数学的帰納法（1 歩ぶんの保証で、無限を覆う）— ハノイの塔から、無数の主張をドミノで倒す。土台と保証の両方が要る理由まで",
  },
  /* 数B: 統計的な推測（池田本 第8章・背骨 docs/statistical_inference_series_design.md・全14系列）
   * 数Ⅰ・A「データの分析」の続き。要約が捨てたものの先で、それでも言えることを
   * 確率で保証する——数Ⅱ・B の閉じ石。 */
  {
    series: STAT_RV_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "確率変数と確率分布（起こりやすさで重みをつける）— 分布表を作る、確率の和は $1$、データの平均と同じ場所へ着く $2$ 本の道、そして「値の単純平均」が大きく外れる場面まで",
  },
  {
    series: STAT_VAR_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "分散と標準偏差（散らばりも、期待値の計算に帰着する）— 偏差の $2$ 乗の期待値、$E(X^2)-\\{E(X)\\}^2$ という $2$ つ目の道、期待値が同じで散らばりだけが違う $2$ つの分布まで",
  },
  {
    series: STAT_BINOM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "二項分布（$2$ つの数だけで、分布まるごとを言い当てる）— 反復試行から $B(n,p)$ へ、$np$ と $np(1-p)$、逆に $n$ を当てる、そして「二項」の名の由来まで",
  },
  {
    series: STAT_TRANSFORM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "確率変数の変換（位置は動くのに、形は動かない）— 足し算は平均だけを動かし、かけ算は散らばりを $2$ 乗で動かす。$\\sigma$ が $|k|$ 倍になる理由まで",
  },
  {
    series: STAT_JOINT_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "$2$ 変数の確率分布と独立（表のまわりと、表の中身）— 周辺分布が決まっても中身は決まらない、独立ならただ $1$ つに決まる。同じ試行から決まるのに独立になる場面まで",
  },
  {
    series: STAT_SUM_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "期待値の和の法則（見張りをつける）— 表の中身を知らなくても和の期待値は出せる。旗を立てて足すだけで、正面突破では届かない問いが $3$ 行で片づく",
  },
  {
    series: STAT_CONT_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "連続型の確率変数と確率密度関数（確率は点ではなく、幅に宿る）— 起こりうるのに確率 $0$、密度は幅を与えて初めて確率になる。定積分との合流まで",
  },
  {
    series: STAT_NORMAL_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "正規分布と標準正規分布表（$2$ つの数が、曲線を $1$ 本に決める）— $m$ は位置・$\\sigma$ は形、表の読みと対称性、そして表の逆引きまで",
  },
  {
    series: STAT_STANDARDIZE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "正規分布の標準化（ものさしを取り替えて、$1$ 枚の表に帰着させる）— 原点を平均に・$1$ 目盛りを標準偏差に。平均も散らばりも違う $2$ つを比べる山場まで",
  },
  {
    series: STAT_APPROX_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "二項分布と正規分布（数え上げの分布が、なめらかな曲線に吸い寄せられる）— 期待値と分散をそろえれば重なる。近似が効く場面と、破れる場面の両方まで",
  },
  {
    series: STAT_SAMPLING_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "標本調査と標本平均の分布（一度きりの平均を、確率変数と見る）— かたよらないこと・$n$ で縮むこと、そしてどんな母集団から始めても釣鐘に近づくことまで",
  },
  {
    series: STAT_ESTIMATE_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "母平均の推定（不等式を、ひっくり返す）— 神の視点と人間の視点は同じ $1$ 本の式。確からしさを上げるほど幅が広がる、というつり合いまで",
  },
  {
    series: STAT_PROPORTION_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "母比率の推定（「する／しない」を、$0$ と $1$ に翻訳する）— 比率は平均の特別な場合。$\\sigma$ の席に $\\sqrt{p'(1-p')}$ が座るだけで、前の系列がそのまま効く",
  },
  {
    series: STAT_TEST_SERIES,
    subject: "secondary2",
    subjectLabel: "高校数学Ⅱ・B",
    topicGroup: "統計的な推測",
    shortDescription:
      "仮説検定（言いたいことを、いったん否定してみる）— 帰無仮説・有意水準・棄却域、片側と両側。「棄却できない」は「正しい」ではない、という締めまで",
  },
  /* 旧「ベクトル（数B 旧／数C 新）」2 系列（algebra2_vec_mag_01・algebra2_dot_01）は
     数Ⅲ・C 第9章ユニットの系列8・系列6 へ吸収（背骨 §8 裁定 Q5 案1・SERIES_REDIRECTS）。 */
  /* === 高校数学Ⅲ・C（池田洋介『数学Ⅲ・C 入門問題精講』の章順） === */
  /* 第1章 いろいろな関数（背骨：docs/math3c_functions_design.md） */
  {
    series: M3F_DEVICE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "関数という装置（名前をつけて、1 個のものにする）— 代入・逆算・係数決めから、式では書けない関数まで。関数が「値を出す手続き」から「持ち運べるもの」に変わる入口",
  },
  {
    series: M3F_DOMAIN_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "定義域と値域（入れてよい数の範囲は、誰が決める？）— 外から窓を切るのと、関数自身の性質が拒むのとの違い。分母・真数・根号の中が定義域を決める",
  },
  {
    series: M3F_COMPOSE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "合成関数（箱をつなぐ）— つなぐ順番を変えると別の関数になる。$f\\circ g$ は $g$ が先に動く。合成と積は違う",
  },
  {
    series: M3F_DECOMPOSE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "関数を分割してとらえる — $1$ つに見える式の中を覗いて $2$ つの箱に分ける。$t$ とおく一手が、合成関数の微分法と置換積分の土台になる",
  },
  {
    series: M3F_FRAC_GRAPH_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "$1$ 次分数関数のグラフ — 割り算を $1$ 回すると、中心と漸近線が見える。すべての $1$ 次分数関数は $\\dfrac{k}{x}$ の平行移動",
  },
  {
    series: M3F_FRAC_SOLVE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "分数方程式と分数不等式 — 分母を払う操作には「$0$ で割らない」「符号で向きが変わる」の $2$ つの但し書きがつく",
  },
  {
    series: M3F_INVERSE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "逆関数（裏返せるように、半分を捨てる）— 裏返した対応はいつも関数とは限らない。$1$ 対 $1$ にするまで定義域を狭める代償",
  },
  {
    series: M3F_IRRATIONAL_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数",
    shortDescription:
      "無理関数のグラフ — $2$ 乗を巻き戻すと放物線が横に寝る。$4$ つの向きは符号の置き換えだけで作れる",
  },
  /* 第2章 数列の極限（背骨：docs/math3c_limits_design.md） */
  {
    series: M3L_INTRO_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "無限に続いていく数列（行き先を問う）— 一般項で捕まえた列に、こんどは「どこへ向かうか」を問う。$n$ の肩の符号ひとつが、列の運命を分ける",
  },
  {
    series: M3L_GEO_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "等比数列の極限（公比ひとつで運命が決まる）— 同じ「かけ続ける」操作なのに、消える列・暴れる列・止まったままの列に分かれる。分かれ目は公比のどこにあるか",
  },
  {
    series: M3L_POLY_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "不定形①——多項式の綱引き — $\infty-\infty$ も $\dfrac{\infty}{\infty}$ も、そのままでは結末が決まらない。最高次で割ると「ゴマ粒」が $0$ に変わる",
  },
  {
    series: M3L_EXP_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "不定形②——指数の綱引き — 多項式では次数、指数では**底**が強さを決める。$\dfrac10$ 型は $\infty$ とは限らず、分母の近づき方で結末が変わる",
  },
  {
    series: M3L_SQRT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "不定形③——根号と有理化 — 割るが効かないとき、掛けて消す。分子の有理化は「分母の有理化」の逆で、$\infty-\infty$ を有限へ移す",
  },
  {
    series: M3L_RECUR_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "漸化式で定まる数列の極限（動かない点）— となりとの関係だけで決まる列に、行き先はあるか。特性方程式の解＝入れても変わらない数",
  },
  {
    series: M3L_SQUEEZE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "はさみうちの原理（大ざっぱに見積もって、言い当てる）— 暴れてつかめない列を、単純な $2$ 本ではさむ。木を見ずに森を見る",
  },
  {
    series: M3L_SERIES_DEF_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "無限級数（終わりのない足し算に、答えを定める）— 無限個の和はもともと定義されていない。部分和という有限の列を作り、その極限を「和」と呼ぶ",
  },
  {
    series: M3L_GEOSERIES_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "無限等比級数（列は止まるのに、和が暴れるとき）— 等比数「列」と等比「級数」で収束条件がずれる。たった $1$ つの公比 $r=1$ が境目",
  },
  {
    series: M3L_CONV_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "数列の極限",
    shortDescription:
      "級数が収束するための条件（縮むだけでは足りない）— 項が $0$ に近づくのは必要か、十分か。一歩の幅を縮め続けても、着くとは限らない",
  },
  /* 第3章 関数の極限と微分（背骨：docs/math3c_diff_design.md・2026-09-27 凍結） */
  {
    series: M3D_LIM_INFTY_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "関数の極限——数列と何が違う — 数列は「とびとび」、関数は「べったり」。$x$ を負の方向へ飛ばせるようになった瞬間、$\\sqrt{x^2}$ は $x$ でなくなる",
  },
  {
    series: M3D_LIM_ZERO_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "不定形の原因を取り除く — $\\dfrac{0}{0}$ は「決まらない」のではなく、決めるのを邪魔しているものがまだ残っている。因数分解で取り出し、有理化で呼び出す",
  },
  {
    series: M3D_LIM_SIDE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "右極限と左極限（「近づく」に向きがある）— 極限が存在するとは「$1$ つの数がある」ことではなく、**右から来た先と左から来た先が一致する**こと",
  },
  {
    series: M3D_CONT_DEF_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "関数の連続（「つながっている」を絵なしで言う）— 行き先が $1$ つに決まるか、そしてその高さに値が置いてあるか。**直せる破れ方と、直せない破れ方**がある",
  },
  {
    series: M3D_DEF_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "微分の定義（測り方は同じ。相手が変わる）— 数Ⅱ・B の測り方はそのまま。多項式でない相手に向けたとき、**その測り方が失敗する場所**がはじめて見える",
  },
  {
    series: M3D_DIFFCONT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "微分可能と連続（上位互換）— なめらかなら必ずつながっている。逆は成り立たない。**真ん中の欄が空でない**ことが、$2$ つを別の名前で呼ぶ理由",
  },
  {
    series: M3D_POW_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "導関数と $(x^{\\alpha})'$（肩を下ろす規則はどこまで広がる）— 定義から $3$ つ出して指数でそろえると、**肩が負でも分数でも同じ形**だった。規則を作ると定義に戻らずに済む",
  },
  {
    series: M3D_PROD_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "積の微分（差を「中継地点」で割る）— 積が分けられないのは $2$ つが同時に動くから。中継地点を置いて「片方ずつ」に直すと、和の形に書き直せる",
  },
  {
    series: M3D_QUOT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "商の微分と微分の記号（覚えるしかない？）— 分母は $2$ 乗、分子は引き算。$\\dfrac{d}{dx}$ と $\\dfrac{d}{dt}$ は**どれを動かしてどれを止めるか**を書き分ける記号",
  },
  {
    series: M3D_CHAIN_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "合成関数の微分法（装置をつなぐ）— つないだ装置の変化率は、それぞれの変化率の**かけ算**。関数の合成が数のかけ算に化ける。商の公式もここで作れる",
  },
  {
    series: M3D_INV_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "関数の極限と微分",
    shortDescription:
      "逆関数の微分法（裏返すと逆数）— 難しい向きの微分を、易しい向きの微分に置きかえる。章のはじめに預けた $(x^{\\alpha})'$ を、ここで自分の手で返す",
  },
  /* 第4章 いろいろな関数の微分（背骨：docs/math3c_various_diff_design.md・2026-09-30 凍結） */
  {
    series: M3VD_TRIG_LIM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "三角関数の極限（約分できない $\\frac00$）— $\\dfrac{\\sin t}{t}$ は約分も有理化も効かない。弦・弧・接線の長さを面積に変えて、2 枚の壁ではさむ",
  },
  {
    series: M3VD_SUM_PROD_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "和積の公式（差を積に）— 加法定理 2 本を足し引きするだけで、和や差が積に変わる。差を積にすると、2 つの角のへだたりが因子として外に出る",
  },
  {
    series: M3VD_TRIG_DIFF_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "三角関数の微分（原点の傾きを全点へ）— $(\\sin x)'=\\cos x$。原点での傾き $1$ を和積の公式が運ぶ。角を度で測ると、その $1$ が $\\frac{\\pi}{180}$ に崩れる",
  },
  {
    series: M3VD_TRIG_COMB_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "三角関数と積・商・合成（道具の総動員）— 部品が三角関数に替わっても、第3章のつなぎ方はそのまま効く。公式を押す前に、畳める式は畳む",
  },
  {
    series: M3VD_LOG_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "対数関数の微分（ミッシングリンクと $e$）— 微分して $\\frac1x$ になる $x^\\alpha$ は無い。その穴を対数関数が埋め、$1^\\infty$ の綱引きの行き先に定数 $e$ が現れる",
  },
  {
    series: M3VD_NATLOG_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "自然対数（底を選ぶ）— 底を $e$ にすると係数が消えて $(\\log x)'=\\frac1x$。合成は「中の傾き ÷ 中の式」。自然さを決めるのは、式がどれだけ単純になるか",
  },
  {
    series: M3VD_EXP_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "指数関数の微分（微分しても自分自身）— $(e^x)'=e^x$。傾きがいつも高さに等しい。底が $e$ でないと係数 $\\log a$ が付く",
  },
  {
    series: M3VD_ELIM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "e と極限（極限 3 兄弟）— $\\frac{\\sin t}{t}$・$\\frac{\\log(1+t)}{t}$・$\\frac{e^t-1}{t}$ はどれも出発点での接線の傾き。$2^x$ と $4^x$ の割線で底 $e$ をはさむ",
  },
  {
    series: M3VD_LOGDIFF_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな関数の微分",
    shortDescription:
      "対数微分法（対数は触媒）— $\\log$ をとると積は和に・累乗は係数に。微分して $y$ を掛けて戻す。$x^x$ と $(x^\\alpha)'$ の返済",
  },
  /* 第5章 微分法の応用（背骨：docs/math3c_diff_app_design.md・2026-10-01 凍結） */
  {
    series: M3DA_TANGENT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "接線と法線（点が外にあるなら、接点を文字で置く）— 材料は「通る点」と「傾き」の 2 つ。点が曲線の外なら接点を文字で置く。傾きの無い縦の法線も取りこぼさない",
  },
  {
    series: M3DA_EXTREMUM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "増減と最大最小（符号を決める因子を取り出す）— いつも正の因子をよけると、上り下りを決める因子が残る。f'(p)=0 は候補を出すだけで、前後の符号が答えを決める",
  },
  {
    series: M3DA_GRAPH_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "グラフの両端と抜け（多項式の感覚が外れるところ）— 分数関数は増減表だけでは形が決まらない。両端の行き先と抜けの前後を書き足すと、極大値が極小値より小さいことさえ起きる",
  },
  {
    series: M3DA_CONCAVE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "凹凸と変曲点（傾きの変わり方を読む）— 第2次導関数の符号がふくらみ方を決める。f''=0 も候補を出すだけで、前後で符号が変わる点だけが変曲点",
  },
  {
    series: M3DA_EQUATION_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "方程式と不等式（両端が解の個数を決める）— 方程式をグラフの高さに翻訳して解の個数を数える。相手が指数・対数なら、極値だけでなく両端の行き先まで見る",
  },
  {
    series: M3DA_SQUEEZE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "関数のはさみうち（預けた極限を返す）— 約分も有理化も効かない極限を、微分で作った壁ではさむ。log ≪ 多項式 ≪ 指数の力関係を、自分で確かめる",
  },
  {
    series: M3DA_IVT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "中間値の定理（途切れない線は、必ず横切る）— 解けなくても「どこかに必ず解がある」と言える。言えるのは連続な区間の中だけで、しかも「少なくとも」まで",
  },
  {
    series: M3DA_MVT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "平均値の定理（1 点の傾きと 2 点の差）— 2 点を結ぶ直線と平行な接線が、あいだのどこかにある。「f' > 0 なら増加」の根拠と、その前提",
  },
  {
    series: M3DA_PARAM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "パラメータ表示の曲線（t を消さずに形を読む）— x と y を別々に t で微分して、点の進む向きを読む。1 つの点に t が 2 つ対応する所で、曲線は自分自身と交わる",
  },
  {
    series: M3DA_VELOCITY_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "速度と接線の傾き（2 つの変化率の比）— 速度の向きが接線の向き。t を消せない曲線でも傾きが出て、同じ点を 2 回通れば接線は 2 本",
  },
  {
    series: M3DA_IMPLICIT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "微分法の応用",
    shortDescription:
      "陰関数の微分（y を解かずに微分する）— 関係式の両辺を x で微分すれば、円も上下に分けずに傾きが出る。傾きは x と y の式なので、同じ x でも点ごとに違う",
  },
  /* 第6章 積分法（背骨：docs/math3c_integral_design.md・2026-10-01 凍結） */
  {
    series: M3INT_BASIC_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "巻き戻しと倍率のずれ（候補を微分して、ずれた倍率で割る）— 微分の公式を逆から読んで候補を作り、微分して確かめる。ずれが数をかけただけなら、その数で割れば直る",
  },
  {
    series: M3INT_LOG_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "1/x の巻き戻し（負の側をどう覆うか）— log x が届かない x<0 の側は、折り返した log(−x) が受け持つ。2 本を貼り合わせると log|x|",
  },
  {
    series: M3INT_RESHAPE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "作り替えて巻き戻す（展開・次数下げ・分数を分ける）— 和と定数倍は巻き戻しを通り抜ける。読めない形は巻き戻せる形の和に作り替える。ずれが x の式なら、割っても直らない",
  },
  {
    series: M3INT_TRACE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "合成関数の微分を逆に読む（内側の微分が掛かっていたら）— かたまりの微分がはじめから掛かっている形は、外側だけ巻き戻せる。f′f^n・f′/f・f′e^f",
  },
  {
    series: M3INT_SUBST_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "置換積分（変数をすり替える）— かたまりを t と名づけ、残りの部分 × dx を dt に。x を t で表す向きもある。x・dx・区間を全部すり替える",
  },
  {
    series: M3INT_PARTS_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "積の微分を逆に読む（片方だけ巻き戻して、はみ出しを打ち消す）— 両方巻き戻すと外れる。片方だけ巻き戻すと、はみ出しが 1 つ出る。はみ出しが易しくなる側を巻き戻す",
  },
  {
    series: M3INT_CYCLE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "循環と組み合わせ（終わらない道を方程式で閉じる）— 指数 × 三角は 2 回で出発点の積分が戻る。それを未知数と見て 1 次方程式で閉じる。すり替え・分ける・面積とも組み合わせる",
  },
  {
    series: M3INT_DEFINITE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "定積分（巻き戻さずに値が分かるとき）— 下の端が 0 でも項は消えない。対称な区間では奇関数の部分が 0、くり返す山は 1 個分を数える",
  },
  {
    series: M3INT_DSUBST_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "定積分の置換（区間も一緒にすり替える）— 端を t の目盛りに読み替えれば x に戻さずに済む。減少する置き方では区間が逆向き——そのまま書けばよい",
  },
  {
    series: M3INT_TRIGSUB_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "半円の積分（三角関数で置き換える）— √(a² − x²) は x = a sin θ で根号が外れ、θ は中心から見た角。円の出てこない 1/(x² + a²) にも tan が効く",
  },
  {
    series: M3INT_DPARTS_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法",
    shortDescription:
      "定積分の部分積分と漸化式（1 段ずつ下りて、下から積み上げる）— 端の項は 0 とは限らない。番号のついた積分は漸化式で結ばれ、いちばん下から積み上げる",
  },
  /* 第7章 積分法の応用（背骨：docs/math3c_integral_app_design.md・2026-10-07 凍結） */
  {
    series: M3IA_AREA_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "面積（縦にも横にも切れる）— 曲線が三角・指数・対数になっても縦に切って「上 − 下」。縦だと式が途中で変わる・書けないときは、横に切って「右 − 左」を y で足す",
  },
  {
    series: M3IA_PARAM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "パラメータ曲線の面積（幅を t の目盛りで測り直す）— y dx の幅を t で測り直すと dx/dt が掛かる。t と x の向きが逆なら区間の上下も入れかわる。t を消せない曲線でも面積は出る",
  },
  {
    series: M3IA_VOLUME_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "回転体の体積（切り口の円を足す）— 錐や球の公式は切り口の面積の和。回転体は回転軸に垂直に切ると円で、面積は π×(軸からの距離)²。くり抜いた立体は外の円 − 内の円",
  },
  {
    series: M3IA_SLICE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "切る向きを選ぶ（回転体でない立体と y 軸のまわり）— 向きを変えると切り口の形は変わるが体積は同じ。式に書けない向きは、足す目盛りを取り替える",
  },
  {
    series: M3IA_DISTANCE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "速さを足す（変位と道のり）— 速度を足すと位置の変化、速さを足すと道のり。向きが変わる時刻で区間を割る。平面の上では速さは速度ベクトルの大きさ",
  },
  {
    series: M3IA_ARC_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "曲線の長さ（小さな斜辺を足す）— 1 片は三平方の定理で √((Δx)² + (Δy)²)。t で測れば速さ、x で測れば √(1 + (y′)²) を足す。根号を外すときは符号を見る",
  },
  {
    series: M3IA_RIEMANN_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "長方形ではさむ（面積を長方形の和の行き先で定め直す）— はみ出す長方形と足りない長方形で面積をはさみ、差が 0 に近づくので面積は 1 つに決まる。外側は端の名前でなく、曲線の上がり下がりで決まる",
  },
  {
    series: M3IA_SUMLIM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "長方形の和の行き先を定積分で読む — 1 項を幅 1/n と k/n の式の高さに分けて読む。積分の区間は、足す番号の範囲（k/n が動く範囲）から読む",
  },
  {
    series: M3IA_INEQ_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "値を求めずにはさむ（定積分と不等式）— 関数の大小は積分しても保たれる。原始関数が書けない積分も、和も、はさめば大きさが言える。評価が保証する n と実際の境目は違う",
  },
  {
    series: M3IA_FTC_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "積分法の応用",
    shortDescription:
      "上端が動く定積分（微積分の基本定理のその先）— 上端が x の式なら、中身に上端を入れた値に上端の導関数が掛かる。中に x があれば外へ出してから微分する",
  },
  /* 第8章 いろいろな曲線（背骨：docs/math3c_curves_design.md・2026-10-07 凍結） */
  {
    series: M3CV_ELLIPSE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "楕円（2 点からの距離の和を式にする）— 2 点からの距離の和が一定の点を集めると、どんな式になる？ 式の 2 つの分母は、和や焦点の位置の何を語っている？",
  },
  {
    series: M3CV_STRETCH_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "楕円を円から読む（一方向に伸ばした円）— 円を一方向に伸ばすと、式と面積はどう変わる？ 円の上で測った角 θ は、楕円の上では何を指している？",
  },
  {
    series: M3CV_HYPERBOLA_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "双曲線（2 点からの距離の差を式にする）— 和を差に取りかえると、式と曲線はどう変わる？ 焦点・頂点・漸近線は、式のどこから読める？",
  },
  {
    series: M3CV_PARABOLA_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "放物線（点と直線から同じ距離）— 点と直線から同じ距離にある点を集めると、知っている 2 次関数のグラフになる？ 焦点と準線は、式のどこに隠れている？",
  },
  {
    series: M3CV_TANGENT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "接線の公式（円の接線を伸ばす）— 円の接線を 1 行で書いた置きかえは、楕円・双曲線・放物線でもそのまま効く？ 効くなら、なぜ効く？",
  },
  {
    series: M3CV_TANGENT_FROM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "外の点から引く接線（接点を文字で置く）— 曲線の外の点から引く接線は、どう決める？ 接線の公式に外の点をそのまま入れると、何が出てくる？",
  },
  {
    series: M3CV_CONIC_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "2 次曲線（式の形から曲線を見分ける）— x と y の 2 次式は、どこを見れば楕円・双曲線・放物線のどれと分かる？ 3 つの曲線を 1 つの数で並べられる？",
  },
  {
    series: M3CV_POLAR_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "極座標（距離と角で点を指す）— 点を極からの距離と角で指すと、直交座標と何が変わる？ 同じ点の書き方が 1 つに決まらないのは、困ることか、使えることか？",
  },
  {
    series: M3CV_POLAR_EQ_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "極方程式（直交座標に読みかえる）— r と θ の式は、直交座標に移すとどんな図形になる？ 式の数字は、極から見た図形の何を語っている？",
  },
  {
    series: M3CV_POLAR_CURVE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "いろいろな曲線",
    shortDescription:
      "極方程式のまま調べる（θ を媒介変数にする）— 極方程式の曲線の接線やいちばん高い点を、直交座標に移さずに調べられる？",
  },
  /* 第9章 ベクトル（背骨：docs/math3c_vector_design.md）
   * 旧課程では数B・新課程では数C の単元。旧 topicGroup「ベクトル（数B 旧／数C 新）」の 2 系列
   * （algebra2_vec_mag_01・algebra2_dot_01）は、吸収先の系列6・8 を実装した時点で
   * SERIES_REDIRECTS へ移す（裁定 Q5 案1）。 */
  {
    series: M3V_QUANTITY_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "ベクトルという量（向きと大きさだけを取り出す）— 旧課程 数B・新課程 数C の単元。矢印から向きと大きさを取り出して場所を忘れると、矢印は数のように足したり何倍かしたりできる「概念」になる",
  },
  {
    series: M3V_TRANSFORM_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "基本変形（寄り道と、終点−始点）— 矢印は寄り道しても同じ。「終点を指す矢印 − 始点を指す矢印」に書き直せる。この 2 つの書き換えで、三角形の中のどんな点も式に翻訳される",
  },
  {
    series: M3V_DIVISION_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "内分・外分・重心（「平均」という顔）— やり方が分かったあとで公式にする。数Ⅱの座標の公式と同じ式が「点」のレベルで見え、中点は 2 つの平均・重心は 3 つの平均になる",
  },
  {
    series: M3V_INDEPENDENT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "1 次独立と 2 通りの表し方（一里塚）— 基準の矢印を 2 本決めると、どんな矢印も数の組にただ 1 通りで翻訳される。比の分からない交点を、2 通りに書いて係数を比べる計算だけで決める",
  },
  {
    series: M3V_POSITION_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "位置ベクトル（座標軸をカスタマイズする）— 基準点を 1 つ決めた瞬間、ベクトルが点の位置を表す。図形が座標に合わないなら、座標の方を図形に合わせる。存在範囲は「斜めの座標」の領域",
  },
  {
    series: M3V_DOT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "内積——影で測る— ベクトルの「かけ算」を $\\lvert\\vec a\\rvert\\lvert\\vec b\\rvert\\cos\\theta$ で決めるのはなぜか。$\\cos\\theta$ が影の長さなら、影の足し算が保存される。2 乗の展開公式が余弦定理になる",
  },
  {
    series: M3V_MEASURE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "3 つの値で長さ・角・面積— 基準の 2 本について $\\lvert\\vec a\\rvert,\\lvert\\vec b\\rvert,\\vec a\\cdot\\vec b$ の 3 つの数を持てば、平面上のどんな長さも角も面積も計算で出る。長さは 2 乗して初めて動き出す",
  },
  {
    series: M3V_COMPONENT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "成分表示（直交する基準に固定する）— 基準を「長さ 1・直交」の 2 本に固定すると、ベクトルは座標と同じ顔の数の組になり、内積が角の情報なしに「成分どうしの積の和」で出る",
  },
  {
    series: M3V_LINE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "直線のベクトル方程式と垂線の足— 直線は「ここから」と「この向きに」の 2 つで決まる。始点＋$t$×方向の 1 本の式で直線上のすべての点が書け、垂線の足は内積 $=0$ の 1 次方程式で決まる",
  },
  {
    series: M3V_SPACE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "空間ベクトル（基準が 3 本になるだけ）— 平面が空間に変わっても、内分も重心も共線条件も一文字も変えずに使える。変わるのは基準の本数と、計量に要る値が 3 つから 6 つになること",
  },
  {
    series: M3V_COPLANAR_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "共面条件（当たり前が、条件になる）— 平面ではどんな点も 2 方向で書けるのが当たり前だった。空間に出た瞬間、それが「点 P が平面 ABC 上にある条件」に変わる。係数の和が 1 という合言葉は直線でも平面でも同じ",
  },
  {
    series: M3V_SPACE_COORD_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "空間座標（成分で計量する）— 座標を 1 つ足して $(a,b,c)$ にしただけで、大きさも内積も角も面積も平面の式に項を 1 つ足すだけで出る。ただし平面の面積の近道は空間では効かない",
  },
  {
    series: M3V_SPACE_LINE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "ベクトル",
    shortDescription:
      "空間の直線と平面（交点・垂線の足・体積）— 空間では直線が図に描けない。それでも「始点＋$t$×方向」と「内積 $=0$」だけで、交点も垂線の足も四面体の体積も計算だけで決まる。章の閉じ石",
  },

  /* 第10章 複素数平面（背骨：docs/math3c_complex_design.md） */
  {
    series: M3C_PLANE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "直線から平面へ（$i$ の居場所）— 数直線に置けなかった $i$ は、虚ろだったのではなく、私たちが直線しか見ていなかった。$i$ をかけることが $90°$ 回すことだと分かると、計算が形になる",
  },
  {
    series: M3C_ABS_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "絶対値と $2$ 点間の距離 — 測れるのは原点からの長さだけ。それでも引き算をひと手間はさむと、どこからどこへでも測れる。数直線でやったことが、そのまま平面へ持ち上がる",
  },
  {
    series: M3C_CONJ_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "共役複素数（実軸で折り返す）— 符号をひとつ変えるだけの操作が、「実数である」という言葉の判定を、計算できる等式に変える。$z$ を知らないまま答えを出す道も開く",
  },
  {
    series: M3C_MULT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "かけ算＝絶対値と偏角 — 積を平面に置いても規則は見えない。点の位置ではなく「長さ」と「角」に分けて見た瞬間、かけ算が長さのかけ算と角の足し算に割れる",
  },
  {
    series: M3C_POLAR_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "極形式とかけ算・割り算 — $a+bi$ は「どこにあるか」を教え、「どれだけ回すか」を隠す。書き方を変えると、かけ算が加法定理として割れ、表にない角の三角比までこぼれてくる",
  },
  {
    series: M3C_DEMOIVRE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "ド・モアブルの定理（累乗）— $240$ 乗を展開する道ははじめから閉じている。$n$ 乗を「同じ回転を $n$ 回重ねること」と読み直すと、$360°$ の余りだけが残る",
  },
  {
    series: M3C_NTHROOT_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "$1$ の $n$ 乗根と方程式の解 — 実数の中では $n$ の偶奇でいびつに見えた解の個数。平面に上がると、解はいつでも円を $n$ 等分する位置に並んでいる",
  },
  {
    series: M3C_ROTATE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "回転移動（拡大＋回転）— 実数をかけても伸び縮みするだけ。複素数をかけると平面が回る。正方形の残り $2$ 頂点が、連立ではなくかけ算 $1$ 回で出る",
  },
  {
    series: M3C_ANGLE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "なす角・平行・垂直 — $\\dfrac{\\beta}{\\alpha}$ は「$\\alpha$ を $\\beta$ に変える変換」そのもの。実数なら平行、純虚数なら垂直——判定ではなく、解くべき方程式になる",
  },
  {
    series: M3C_SHAPE_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "条件式から図形を読む — 関係式が $1$ 本あるだけで、点がどこにあるかは分からないのに「どんな三角形か」が決まる。位置は自由、形は不変",
  },
  {
    series: M3C_LOCUS_SERIES,
    subject: "secondary3",
    subjectLabel: "高校数学Ⅲ・C",
    topicGroup: "複素数平面",
    shortDescription:
      "軌跡と円の方程式 — $\\lvert z - \\alpha \\rvert = r$ は「$\\alpha$ からの距離が $r$」という日本語そのもの。条件を式に訳せば図形が出て、式を距離に巻き戻せば図形が読める",
  },
  /* 大学への橋・圏論（背骨：docs/kenron_unit1_design.md・2026-10-08 凍結） */
  {
    series: CAT_MAP_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "写像（割り当て表）— 「出発の全員に、行き先がちょうど一つ」という約束は、どんな表を許し、何について黙っている？",
  },
  {
    series: CAT_COMPOSE_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "合成と恒等（つなぐ・何もしない表）— 二枚の表をつないだ表から、もとの表の何が分かる？ 「何もしない表」は、何によって一つに決まる？",
  },
  {
    series: CAT_CLOSURE_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "閉じる（世界としての圏）— つないだ結果がいつも世界の中にいるには、射をどれだけ足せばよい？ 足すと世界はどこまで大きくなる？",
  },
  {
    series: CAT_LAWS_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "結合法則と約数の圏 — 「どうつないでも同じ」は、どんなつなぎ方で破れる？ 射が高々一本の世界では、なぜひとりでに守られる？",
  },
  {
    series: CAT_ISO_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "同型（行きと帰り）— 「名前を付け替えただけで同じ」と言うには、何を何本持ってくればよい？ 片方の向きだけで戻れる帰り道は、一本に決まる？",
  },
  {
    series: CAT_MONOID_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "モノイド（点が一つの世界）— 同じ射をくり返すとどこへ行き、どの射に戻り道があるかは、何が決める？",
  },
  {
    series: CAT_FUNCTOR_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "関手（世界から世界への翻訳）— 翻訳が守るべき約束は何で、その約束はどこまで値を決めてしまう？",
  },
  {
    series: CAT_NAT_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "自然変換（翻訳どうしの橋）— 二通りの翻訳のあいだをつなぐには、表を何枚選び、何を確かめればよい？ 表が一枚ずつ正しいだけでは、なぜ足りない？",
  },
  {
    series: CAT_PRODUCT_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "積と余積（普遍性）— まとめた名簿が「いちばんよい」とは、どういうこと？ どんな指定もちょうど一本で受け止めることを、数で確かめられる？",
  },
  {
    series: CAT_PUSHOUT_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "押し出し（貼り合わせ）— 重なりのある二つの名簿を、二重にもまとめすぎにもならずに貼ると何人？ いちばんよい貼り合わせが世界に見つからないのは、どんなとき？",
  },
  {
    series: CAT_ADJOINT_SERIES,
    subject: "university",
    subjectLabel: "大学への橋・圏論",
    topicGroup: "圏論入門（第1弾）",
    shortDescription:
      "随伴（比べ方を変えない丸め）— どの整数と比べても答えが変わらない丸め方はどれ？ いちばん近い整数への丸めは、なぜその条件を満たさない？",
  },
];

/**
 * 廃止した系列の旧 seriesId → 現行 seriesId のリダイレクト表。
 *
 * 本サイトは GitHub Pages の static export で、系列は URL の `?seriesId=` クエリで
 * 選ばれる（パスではない）。static export では Next.js の `redirects()` が効かないため、
 * リダイレクトは学習者ビュー（learn/play）側で seriesId を読み替える形で実現する。
 *
 * - algebra2_trig_period_01（旧「三角関数の周期」）→ trig_general_angle_01
 *   周期の内容は系列1（一般角）の step8 に吸収済み。旧URL のリンク切れを防ぐ。
 * - 旧「数と式」5系列（初期プロトタイプ）→ 新ユニットの該当系列
 *   背骨 docs/numbers_expressions_series_design.md D3。**吸収先を実装したものだけ**
 *   ここへ移す（行き先が無いうちにリダイレクトすると学習者が迷子になる）。
 */
export const SERIES_REDIRECTS: Record<string, string> = {
  algebra2_trig_period_01: "trig_general_angle_01",
  algebra_expansion_ab_01: "algebra1_expansion_01",
  algebra_expansion_sq_01: "algebra1_expansion_01",
  algebra_factoring_01: "algebra1_factoring_01",
  algebra_sqrt_simplify_01: "algebra1_completing_square_01",
  algebra_linear_ineq_01: "algebra1_linear_inequality_01",
  algebra_disc_01: "algebra1_discriminant_01",
  /* 関数と関数のグラフ（背骨 D3）：吸収先を実装したのでリダイレクト */
  adv_quad_graph_01: "algebra1_quad_general_graph_01",
  algebra_quad_vertex_01: "algebra1_quad_general_graph_01",
  adv_quad_min_01: "algebra1_quad_minmax_01",
  /* 指数関数・対数関数（背骨 D3）：系列1 へ吸収 */
  algebra2_exp_01: "algebra2_exp_extend_01",
  /* 指数関数・対数関数（背骨 D3）：系列5 へ吸収 */
  algebra2_log_01: "algebra2_log_def_01",
  /* 数列（背骨 D5）：旧プロトタイプ 4 本を 1:1 で吸収 */
  algebra2_arith_nth_01: "algebra2_seq_arith_01",
  algebra2_arith_sum_01: "algebra2_seq_arith_sum_01",
  algebra2_geo_nth_01: "algebra2_seq_geo_01",
  algebra2_geo_sum_01: "algebra2_seq_geo_sum_01",
  /* 場合の数（背骨 D3・§6）：旧「順列 P(n,2)」プロトタイプ → 系5「順列」へ吸収 */
  algebra_perm_01: "algebra1_count_perm_01",
  /* 集合と論理（背骨 D3・§7）：旧「必要条件・十分条件」5 問 → 系6 へ吸収 */
  algebra_necsuf_01: "algebra1_logic_necsuf_01",
  /* データの分析（背骨 D3）：旧プロトタイプ 3 本 → 系2「代表値」・系6「分散と標準偏差」へ吸収。
   * あわせて subject "tertiary"（統計・データ分析）グループはカタログから廃止した。 */
  algebra_mean_01: "algebra1_data_center_01",
  stats_median_01: "algebra1_data_center_01",
  algebra_variance_01: "algebra1_data_variance_01",
  /* 整数の性質（背骨 D4）：旧「約数の個数」5 問プロトタイプ → 系列3 へ吸収 */
  algebra_divisor_01: "algebra1_int_factorization_01",
  /* 微分・積分（背骨 D4）：旧「微分の入り口」5 問プロトタイプ → 系列2「導関数」へ吸収 */
  algebra2_diff_01: "algebra2_calc_derivative_01",
  /* ベクトル（数Ⅲ・C 第9章・背骨 §8 裁定 Q5 案1）：旧 2 系列を系列8「成分表示」・系列6「内積」へ吸収 */
  algebra2_vec_mag_01: "math3_vec_component_01",
  algebra2_dot_01: "math3_vec_dot_01",
  /* 中学代数の鎖 第3章（背骨 docs/middle_equations_design.md）：旧試作を系列12 へ置き換え */
  middle_simul_01: "middle_eq_simul_01",
  /* 中学幾何の鎖（背骨 docs/middle_geo_taikei2_design.md）：旧試作を系列45 へ置き換え */
  middle_pythagorean_01: "middle_geo_pythagoras_01",
  /* 中学の試作「組合せ C(n, 2)」は高校 組合せ（数学ⅠA）へ置き換え */
  middle_combination_01: "algebra1_count_comb_01",
};

/** 旧 seriesId なら現行 seriesId へ読み替える（なければそのまま返す）。 */
export function resolveSeriesId(seriesId: string): string {
  return SERIES_REDIRECTS[seriesId] ?? seriesId;
}

export function findStaticSeries(seriesId: string): LearnerSeries | null {
  const resolved = resolveSeriesId(seriesId);
  const found = STATIC_CATALOG.find((e) => e.series.id === resolved);
  return found?.series ?? null;
}

export const ALL_STATIC_SERIES: LearnerSeries[] = [
  ...ELEMENTARY_1_NUMBER_SERIES_LIST,
  ...ELEMENTARY_1_ORDER_SERIES_LIST,
  ...ELEMENTARY_2_NUMBER_SERIES_LIST,
  ...ELEMENTARY_2_MULT_SERIES_LIST,
  ...ELEMENTARY_3_MULT_SERIES_LIST,
  ...ELEMENTARY_3_NUMBER_SERIES_LIST,
  ...ELEMENTARY_4_NUMBER_SERIES_LIST,
  ...ELEMENTARY_4_MULT_SERIES_LIST,
  ...ELEMENTARY_5_DECIMAL_SERIES_LIST,
  ...ELEMENTARY_5_DIVISION_SERIES_LIST,
  ...ELEMENTARY_5_FRACTION_SERIES_LIST,
  ...ELEMENTARY_5_SOLID_SERIES_LIST,
  ...ELEMENTARY_5_AREA_SERIES_LIST,
  ...ELEMENTARY_4_RELATION_SERIES_LIST,
  ...ELEMENTARY_5_RELATION_SERIES_LIST,
  ...ELEMENTARY_1_GEO_SERIES_LIST,
  ...ELEMENTARY_2_GEO_SERIES_LIST,
  ...ELEMENTARY_3_GEO_SERIES_LIST,
  ...ELEMENTARY_4_ANGLE_SERIES_LIST,
  ...ELEMENTARY_4_GEO_SERIES_LIST,
  ...ELEMENTARY_5_RATE_SERIES_LIST,
  ...ELEMENTARY_6_RELATION_SERIES_LIST,
  ...ELEMENTARY_6_NUMBER_SERIES_LIST,
  ...ELEMENTARY_6_FRACTION_SERIES_LIST,
  ...ELEMENTARY_6_GEO_SERIES_LIST,
  ...ELEMENTARY_1_MEASURE_SERIES_LIST,
  ...ELEMENTARY_2_MEASURE_SERIES_LIST,
  ...ELEMENTARY_2_TIME_SERIES_LIST,
  ...ELEMENTARY_3_MEASURE_SERIES_LIST,
  ...ELEMENTARY_3_MULT2_SERIES_LIST,
  ...ELEMENTARY_3_DATA_SERIES_LIST,
  ...ELEMENTARY_4_DATA_SERIES_LIST,
  ...ELEMENTARY_5_DATA_SERIES_LIST,
  ...ELEMENTARY_6_DATA_SERIES_LIST,
  RATIO_BASIC_SERIES,
  ...NUMBERS_EXPRESSIONS_SERIES_LIST,
  ...FUNCTIONS_GRAPHS_SERIES_LIST,
  ...TRIG_RATIO_SERIES_LIST,
  ...ALGEBRA_1_SERIES_LIST,
  ...MIDDLE_ALGEBRA_SERIES_LIST,
  MA_EXPR_NOTATION_SERIES,
  MA_EXPR_POLYNOMIAL_SERIES,
  MA_EXPR_MONOMIAL_VALUE_SERIES,
  MA_EXPR_EXPLAIN_SERIES,
  MA_EQ_BALANCE_SERIES,
  MA_EQ_LINEAR_SERIES,
  MA_EQ_LINEAR_APPLY_SERIES,
  MA_EQ_SIMUL_SERIES,
  MA_EQ_SIMUL_APPLY_SERIES,
  MA_FN_PROPORTION_SERIES,
  MA_FN_INVERSE_SERIES,
  MA_FN_LINEAR_SERIES,
  MA_FN_EQUATION_GRAPH_SERIES,
  MA_FN_LINEAR_APPLY_SERIES,
  MA_EXPR_APPLY_SERIES,
  MA_SQRT_SERIES,
  MA_SQRT_MULDIV_SERIES,
  MA_SQRT_ADDSUB_SERIES,
  MA_QUAD_EQ_APPLY_SERIES,
  MA_QUAD_FN_SERIES,
  MA_QUAD_CHANGE_SERIES,
  MA_QUAD_LINE_SERIES,
  MA_RELFREQ_SERIES,
  MA_SAMPLING_SERIES,
  MG_MOVE_SERIES,
  MG_CONSTRUCTION_SERIES,
  MG_SECTOR_SERIES,
  MG_SPACE_SERIES,
  MG_SOLID_MEASURE_SERIES,
  MG_ANGLES_SERIES,
  MG_CONGRUENCE_SERIES,
  MG_ISOSCELES_SERIES,
  MG_PARALLELOGRAM_SERIES,
  MG_EQUAL_AREA_SERIES,
  MG_SIMILAR_SERIES,
  MG_PARALLEL_RATIO_SERIES,
  MG_AREA_RATIO_SERIES,
  MG_SIMILAR_APPLY_SERIES,
  MG_INSCRIBED_SERIES,
  MG_TANGENT_SERIES,
  MG_PYTHAGORAS_SERIES,
  MG_PYTHAGORAS_PLANE_SERIES,
  MG_PYTHAGORAS_SPACE_SERIES,
  ...MIDDLE_SCHOOL_SERIES_LIST,
  ...ALGEBRA_2_SERIES_LIST,
  ...MATH3_FUNCTIONS_SERIES_LIST,
  ...MATH3_LIMITS_SERIES_LIST,
  ...MATH3_DIFF_SERIES_LIST,
  ...MATH3_VARIOUS_DIFF_SERIES_LIST,
  ...MATH3_DIFF_APP_SERIES_LIST,
  ...MATH3_INTEGRAL_SERIES_LIST,
  ...MATH3_INTEGRAL_APP_SERIES_LIST,
  ...MATH3_CURVES_SERIES_LIST,
  ...MATH3_VECTOR_SERIES_LIST,
  ...MATH3_COMPLEX_SERIES_LIST,
  ...CATEGORY_SERIES_LIST,
  ...PROOF_SERIES_LIST,
  ...CALCULUS_SERIES_LIST,
  ...SEQUENCE_SERIES_LIST,
  ...STAT_INFERENCE_SERIES_LIST,
  ...EXP_LOG_SERIES_LIST,
  ...TRIG_SERIES_LIST,
  ...COUNTING_SERIES_LIST,
  ...PROBABILITY_SERIES_LIST,
  ...SET_LOGIC_SERIES_LIST,
  ...DATA_ANALYSIS_SERIES_LIST,
  ...GEOMETRY_SERIES_LIST,
  ...INTEGER_SERIES_LIST,
  ...STATISTICS_SERIES_LIST,
  ...ADVANCED_SERIES_LIST,
];

/** `${seriesId}::${stepId}` → 前題からの変化オペレータ。 */
export function buildStepOpIndex(): Map<string, VariationOp | null> {
  const index = new Map<string, VariationOp | null>();
  for (const series of ALL_STATIC_SERIES) {
    for (const step of series.steps) {
      index.set(
        `${series.id}::${step.id}`,
        step.variationFromPrevious,
      );
    }
  }
  return index;
}

/** 旧系列 id を現行 id に直してから、step のオペレータを引く。 */
export function stepOpFromIndex(
  index: Map<string, VariationOp | null>,
  seriesId: string,
  stepId: string,
): VariationOp | null | undefined {
  return index.get(`${resolveSeriesId(seriesId)}::${stepId}`);
}

/**
 * 系列 id から学習者ビューの URL を作る。
 * 国語（俳句）系列は別ルート /learn/haiku、数学系列は /learn/play。
 */
export function seriesHref(seriesId: string): string {
  return seriesId.startsWith("kokugo_")
    ? `/learn/haiku/?seriesId=${seriesId}`
    : `/learn/play/?seriesId=${seriesId}`;
}

/**
 * 系列カタログで、指定した系列カードの近くに着地する URL。
 * おわりのページから戻るときに使う（ページ先頭ではなく、いま歩いた系列へ）。
 */
export function catalogFocusHref(seriesId: string): string {
  return `/learn/?focus=${encodeURIComponent(seriesId)}`;
}

const CATALOG_FOCUS_KEY = "ruisuishiki:catalog_focus";

/** 同一タブ内のバックアップ（Strict Mode の二重マウントでも消えない）。 */
let catalogFocusMemory: string | null = null;

/** おわりのページからカタログへ戻る直前に、着地先の系列 id を残す。 */
export function rememberCatalogFocus(seriesId: string): void {
  catalogFocusMemory = seriesId;
  try {
    sessionStorage.setItem(CATALOG_FOCUS_KEY, seriesId);
  } catch {
    // private mode などでは無視
  }
}

/** カタログ着地先。クエリ ?focus= を優先し、無ければ記憶。 */
export function peekCatalogFocus(search: string): string | null {
  const fromQuery = new URLSearchParams(search).get("focus");
  if (fromQuery) return fromQuery;
  if (catalogFocusMemory) return catalogFocusMemory;
  try {
    return sessionStorage.getItem(CATALOG_FOCUS_KEY);
  } catch {
    return null;
  }
}

/** 着地できたら呼ぶ。一度きりのジャンプにするため記憶を消す。 */
export function clearCatalogFocus(): void {
  catalogFocusMemory = null;
  try {
    sessionStorage.removeItem(CATALOG_FOCUS_KEY);
  } catch {
    // ignore
  }
}
