import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Category from "./Category.js";

const Product = sequelize.define('Product', {
  product_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  available: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Category,
      key: 'category_id'
    }
  }
}, {
  tableName: 'products',
  timestamps: false
});

// Asociación con categoría
Product.belongsTo(Category, { foreignKey: 'category_id' });

export default Product;

