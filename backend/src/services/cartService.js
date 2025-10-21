const pool = require("../config/db");

exports.addToCart = async (userId, productId, quantity = 1) => {
  let connection;
  try {
    connection = await pool.getConnection();

    const [products] = await connection.query(
      "SELECT stock FROM products WHERE id = ?",
      [productId]
    );
    if (products.length === 0) {
      throw new Error("상품을 찾을 수 없습니다.");
    }

    if (products[0].stock < quantity) {
      throw new Error("재고가 부족합니다.");
    }

    const [existingItems] = await connection.query(
      "SELECT * FROM cart WHERE user_id = ? AND product_id = ?",
      [userId, productId]
    );

    if (existingItems.length > 0) {
      const newQuantity = existingItems[0].quantity + quantity;

      if (products[0].stock < newQuantity) {
        throw new Error("재고가 부족합니다.");
      }

      await connection.query(
        "UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?",
        [newQuantity, userId, productId]
      );
    } else {
      await connection.query(
        "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
        [userId, productId, quantity]
      );
    }

    return true;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

exports.getCartItems = async (userId) => {
  let connection;
  try {
    connection = await pool.getConnection();

    const [items] = await connection.query(
      `
      SELECT 
        c.id as cart_id,                    -- 장바구니 항목 ID
        c.quantity,                         -- 수량
        p.id as product_id,                 -- 상품 ID
        p.name,                            -- 상품명
        p.price,                           -- 단가
        p.image_url,                       -- 상품 이미지 URL
        p.stock,                           -- 재고 수량
        (p.price * c.quantity) as total_price -- 해당 항목의 총 가격 (단가 × 수량)
      FROM cart c
      JOIN products p ON c.product_id = p.id  -- 상품 정보와 조인
      WHERE c.user_id = ?                     -- 특정 사용자의 장바구니만 조회
      ORDER BY c.created_at DESC              -- 최근 추가한 순서대로 정렬
    `,
      [userId]
    );

    return items;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

exports.updateCartItem = async (userId, productId, quantity) => {
  let connection;
  try {
    connection = await pool.getConnection();

    const [products] = await connection.query(
      "SELECT stock FROM products WHERE id = ?",
      [productId]
    );
    if (products.length === 0) {
      throw new Error("상품을 찾을 수 없습니다.");
    }

    if (products[0].stock < quantity) {
      throw new Error("재고가 부족합니다.");
    }

    const [result] = await connection.query(
      "UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?",
      [quantity, userId, productId]
    );

    if (result.affectedRows === 0) {
      throw new Error("장바구니 항목을 찾을 수 없습니다.");
    }

    return true;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

exports.removeFromCart = async (userId, productId) => {
  let connection;
  try {
    connection = await pool.getConnection();

    const [result] = await connection.query(
      "DELETE FROM cart WHERE user_id = ? AND product_id = ?",
      [userId, productId]
    );

    if (result.affectedRows === 0) {
      throw new Error("장바구니 항목을 찾을 수 없습니다.");
    }

    return true;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

exports.clearCart = async (userId) => {
  let connection;
  try {
    connection = await pool.getConnection();

    await connection.query("DELETE FROM cart WHERE user_id = ?", [userId]);
    return true;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};
