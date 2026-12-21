export const CONFIG = {

    // 迷路
    MAP_SIZE: 15,
    MAP_MARGIN: 40,

    // タイル
    DEFAULT_TILE_SIZE: 32,

    // ウナギ
    EEL_SPEED: 2.5,
    EEL_RADIUS: 8,

    // ニョロニョロ
    BODY_COUNT: 16,
    BODY_RADIUS: 7,

    EYE_RADIUS: 1.3,

    TAIL_TIP_LENGTH: 14,
    TAIL_TIP_WIDTH: 3,

    TAIL_CURVE_FORWARD: 8,
    TAIL_CURVE_WIDTH: 4,

    // 尾先の向き補正
    TAIL_DIRECTION_CURRENT: 0.7,
    TAIL_DIRECTION_PREVIOUS: 0.3,

    BODY_DELAY: 4,

    // 頭
    HEAD_LENGTH_RATIO: 0.55,

    // ゴール
    GOAL_RADIUS: 10,

    // 色
    COLORS: {
        BACKGROUND: "#9ed8ff",
        WALL: "#355",
        STAGE1_WALL: "#526F78",
        GOAL: "gold",

        EEL: "#5b5538",
        FIN: "#7a7154"
    }

};
