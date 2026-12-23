/**
 * 図形の系列の「問題の図」と「ヒント3の図」（系列ごとに1ファイル）。
 * マーカー：<<MGS_系列番号_step>>＝中学の問題の図／<<MGH_系列番号_step>>＝中学のヒント3の図／<<EGH_系列id_step>>＝小学校のヒント3の図／<<HGS_系列id_step>>＝高校の問題の図／<<HGH_系列id_step>>＝高校のヒント3の図。
 */

import type { ReactElement } from "react";
import { MG_HINT_FIGURES } from "../figuresMiddleGeoHints";
import { MG_STEP_FIGURES } from "../figuresMiddleGeoSteps";
import { FIGURES as M31 } from "./middle31";
import { FIGURES as M32 } from "./middle32";
import { FIGURES as M33 } from "./middle33";
import { FIGURES as M34 } from "./middle34";
import { FIGURES as M35 } from "./middle35";
import { FIGURES as M36 } from "./middle36";
import { FIGURES as M37 } from "./middle37";
import { FIGURES as M38 } from "./middle38";
import { FIGURES as M39 } from "./middle39";
import { FIGURES as M40 } from "./middle40";
import { FIGURES as M41 } from "./middle41";
import { FIGURES as M42 } from "./middle42";
import { FIGURES as M43 } from "./middle43";
import { FIGURES as M44 } from "./middle44";
import { FIGURES as M45 } from "./middle45";
import { FIGURES as M46 } from "./middle46";
import { FIGURES as M47 } from "./middle47";
import { FIGURES as E1_SHAPES_01 } from "./e1_shapes_01";
import { FIGURES as E2_POLYGONS_01 } from "./e2_polygons_01";
import { FIGURES as E2_BOX_01 } from "./e2_box_01";
import { FIGURES as E3_CIRCLE_01 } from "./e3_circle_01";
import { FIGURES as E3_TRIANGLES_01 } from "./e3_triangles_01";
import { FIGURES as E4_ANGLE_01 } from "./e4_angle_01";
import { FIGURES as E4_PARALLEL_01 } from "./e4_parallel_01";
import { FIGURES as E4_CUBOID_01 } from "./e4_cuboid_01";
import { FIGURES as E4_AREA_01 } from "./e4_area_01";
import { FIGURES as E5_PARALLELOGRAM_01 } from "./e5_parallelogram_01";
import { FIGURES as E5_TRIANGLE_AREA_01 } from "./e5_triangle_area_01";
import { FIGURES as E5_TRAPEZOID_AREA_01 } from "./e5_trapezoid_area_01";
import { FIGURES as E5_PRISM_01 } from "./e5_prism_01";
import { FIGURES as E5_VOLUME_01 } from "./e5_volume_01";
import { FIGURES as E5_POLYGON_ANGLE_01 } from "./e5_polygon_angle_01";
import { FIGURES as E5_CONGRUENT_FIGURES_01 } from "./e5_congruent_figures_01";
import { FIGURES as E5_CIRCUMFERENCE_01 } from "./e5_circumference_01";
import { FIGURES as E5_REGULAR_POLYGON_01 } from "./e5_regular_polygon_01";
import { FIGURES as E6_SYMMETRY_01 } from "./e6_symmetry_01";
import { FIGURES as E6_SCALE_01 } from "./e6_scale_01";
import { FIGURES as E6_CIRCLE_AREA_01 } from "./e6_circle_area_01";
import { FIGURES as E6_PRISM_VOLUME_01 } from "./e6_prism_volume_01";
import { FIGURES as E6_ESTIMATE_01 } from "./e6_estimate_01";
import { FIGURES as H_GEO_BISECTOR } from "./high_geo_bisector";
import { FIGURES as H_GEO_CEVA } from "./high_geo_ceva";
import { FIGURES as H_GEO_MENELAUS } from "./high_geo_menelaus";
import { FIGURES as H_GEO_CENTERS } from "./high_geo_centers";
import { FIGURES as H_GEO_INSCRIBED } from "./high_geo_inscribed";
import { FIGURES as H_GEO_CYCLIC_TANGENT } from "./high_geo_cyclic_tangent";
import { FIGURES as H_GEO_POWER } from "./high_geo_power";
import { FIGURES as H_TRIG_TAN } from "./high_trig_tan";
import { FIGURES as H_TRIG_SINCOS } from "./high_trig_sincos";
import { FIGURES as H_TRIG_SPECIAL } from "./high_trig_special";
import { FIGURES as H_TRIG_AREA_COSINE } from "./high_trig_area_cosine";
import { FIGURES as H_TRIG_OBTUSE } from "./high_trig_obtuse";
import { FIGURES as H_TRIG_IDENTITY } from "./high_trig_identity";
import { FIGURES as H_TRIG_COSINE_APP } from "./high_trig_cosine_app";
import { FIGURES as H_TRIG_SINE_LAW } from "./high_trig_sine_law";
import { FIGURES as H_ADV_LINE_EQUATION } from "./high_adv_line_equation";
import { FIGURES as H_ADV_POINT_LINE_DISTANCE } from "./high_adv_point_line_distance";
import { FIGURES as H_ADV_CIRCLE_EQUATION } from "./high_adv_circle_equation";
import { FIGURES as H_ADV_NUMBER_LINE } from "./high_adv_number_line";
import { FIGURES as H_ADV_CIRCLE_LINE } from "./high_adv_circle_line";
import { FIGURES as H_ADV_CIRCLE_TANGENT } from "./high_adv_circle_tangent";
import { FIGURES as H_ADV_BUNDLE } from "./high_adv_bundle";
import { FIGURES as H_ADV_LOCUS } from "./high_adv_locus";
import { FIGURES as H_ADV_PARAMETRIC } from "./high_adv_parametric";
import { FIGURES as H_ADV_REGION } from "./high_adv_region";
import { FIGURES as H_ADV_LINEAR_PROGRAMMING } from "./high_adv_linear_programming";
import { FIGURES as H_VEC_QUANTITY } from "./high_vec_quantity";
import { FIGURES as H_VEC_TRANSFORM } from "./high_vec_transform";
import { FIGURES as H_VEC_DIVISION } from "./high_vec_division";
import { FIGURES as H_VEC_INDEPENDENT } from "./high_vec_independent";
import { FIGURES as H_VEC_POSITION } from "./high_vec_position";
import { FIGURES as H_VEC_DOT } from "./high_vec_dot";
import { FIGURES as H_VEC_MEASURE } from "./high_vec_measure";
import { FIGURES as H_VEC_COMPONENT } from "./high_vec_component";
import { FIGURES as H_VEC_LINE } from "./high_vec_line";
import { FIGURES as H_VEC_SPACE } from "./high_vec_space";
import { FIGURES as H_VEC_COPLANAR } from "./high_vec_coplanar";
import { FIGURES as H_VEC_SPACE_COORD } from "./high_vec_space_coord";
import { FIGURES as H_VEC_SPACE_LINE } from "./high_vec_space_line";
import { FIGURES as H_CPX_PLANE } from "./high_cpx_plane";
import { FIGURES as H_CPX_ABS } from "./high_cpx_abs";
import { FIGURES as H_CPX_CONJ } from "./high_cpx_conj";
import { FIGURES as H_CPX_MULT } from "./high_cpx_mult";
import { FIGURES as H_CPX_POLAR } from "./high_cpx_polar";
import { FIGURES as H_CPX_DEMOIVRE } from "./high_cpx_demoivre";
import { FIGURES as H_CPX_NTHROOT } from "./high_cpx_nthroot";
import { FIGURES as H_CPX_ROTATE } from "./high_cpx_rotate";
import { FIGURES as H_CPX_ANGLE } from "./high_cpx_angle";
import { FIGURES as H_CPX_SHAPE } from "./high_cpx_shape";
import { FIGURES as H_CPX_LOCUS } from "./high_cpx_locus";
import { FIGURES as H_CV_ELLIPSE } from "./high_cv_ellipse";
import { FIGURES as H_CV_STRETCH } from "./high_cv_stretch";
import { FIGURES as H_CV_HYPERBOLA } from "./high_cv_hyperbola";
import { FIGURES as H_CV_PARABOLA } from "./high_cv_parabola";
import { FIGURES as H_CV_TANGENT } from "./high_cv_tangent";
import { FIGURES as H_CV_TANGENT_FROM } from "./high_cv_tangent_from";
import { FIGURES as H_CV_CONIC } from "./high_cv_conic";
import { FIGURES as H_CV_POLAR } from "./high_cv_polar";
import { FIGURES as H_CV_POLAR_EQ } from "./high_cv_polar_eq";
import { FIGURES as H_CV_POLAR_CURVE } from "./high_cv_polar_curve";

export const GEO_FIGURES: Record<string, () => ReactElement> = {
  ...MG_STEP_FIGURES,
  ...MG_HINT_FIGURES,
  ...M31,
  ...M32,
  ...M33,
  ...M34,
  ...M35,
  ...M36,
  ...M37,
  ...M38,
  ...M39,
  ...M40,
  ...M41,
  ...M42,
  ...M43,
  ...M44,
  ...M45,
  ...M46,
  ...M47,
  ...E1_SHAPES_01,
  ...E2_POLYGONS_01,
  ...E2_BOX_01,
  ...E3_CIRCLE_01,
  ...E3_TRIANGLES_01,
  ...E4_ANGLE_01,
  ...E4_PARALLEL_01,
  ...E4_CUBOID_01,
  ...E4_AREA_01,
  ...E5_PARALLELOGRAM_01,
  ...E5_TRIANGLE_AREA_01,
  ...E5_TRAPEZOID_AREA_01,
  ...E5_PRISM_01,
  ...E5_VOLUME_01,
  ...E5_POLYGON_ANGLE_01,
  ...E5_CONGRUENT_FIGURES_01,
  ...E5_CIRCUMFERENCE_01,
  ...E5_REGULAR_POLYGON_01,
  ...E6_SYMMETRY_01,
  ...E6_SCALE_01,
  ...E6_CIRCLE_AREA_01,
  ...E6_PRISM_VOLUME_01,
  ...E6_ESTIMATE_01,
  ...H_GEO_BISECTOR,
  ...H_GEO_CEVA,
  ...H_GEO_MENELAUS,
  ...H_GEO_CENTERS,
  ...H_GEO_INSCRIBED,
  ...H_GEO_CYCLIC_TANGENT,
  ...H_GEO_POWER,
  ...H_TRIG_TAN,
  ...H_TRIG_SINCOS,
  ...H_TRIG_SPECIAL,
  ...H_TRIG_AREA_COSINE,
  ...H_TRIG_OBTUSE,
  ...H_TRIG_IDENTITY,
  ...H_TRIG_COSINE_APP,
  ...H_TRIG_SINE_LAW,
  ...H_ADV_LINE_EQUATION,
  ...H_ADV_POINT_LINE_DISTANCE,
  ...H_ADV_CIRCLE_EQUATION,
  ...H_ADV_NUMBER_LINE,
  ...H_ADV_CIRCLE_LINE,
  ...H_ADV_CIRCLE_TANGENT,
  ...H_ADV_BUNDLE,
  ...H_ADV_LOCUS,
  ...H_ADV_PARAMETRIC,
  ...H_ADV_REGION,
  ...H_ADV_LINEAR_PROGRAMMING,
  ...H_VEC_QUANTITY,
  ...H_VEC_TRANSFORM,
  ...H_VEC_DIVISION,
  ...H_VEC_INDEPENDENT,
  ...H_VEC_POSITION,
  ...H_VEC_DOT,
  ...H_VEC_MEASURE,
  ...H_VEC_COMPONENT,
  ...H_VEC_LINE,
  ...H_VEC_SPACE,
  ...H_VEC_COPLANAR,
  ...H_VEC_SPACE_COORD,
  ...H_VEC_SPACE_LINE,
  ...H_CPX_PLANE,
  ...H_CPX_ABS,
  ...H_CPX_CONJ,
  ...H_CPX_MULT,
  ...H_CPX_POLAR,
  ...H_CPX_DEMOIVRE,
  ...H_CPX_NTHROOT,
  ...H_CPX_ROTATE,
  ...H_CPX_ANGLE,
  ...H_CPX_SHAPE,
  ...H_CPX_LOCUS,
  ...H_CV_ELLIPSE,
  ...H_CV_STRETCH,
  ...H_CV_HYPERBOLA,
  ...H_CV_PARABOLA,
  ...H_CV_TANGENT,
  ...H_CV_TANGENT_FROM,
  ...H_CV_CONIC,
  ...H_CV_POLAR,
  ...H_CV_POLAR_EQ,
  ...H_CV_POLAR_CURVE,
};
