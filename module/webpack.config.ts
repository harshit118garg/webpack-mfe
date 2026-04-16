import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { ModuleFederationPlugin } from "@module-federation/enhanced/webpack";

export default {
  mode: "development" as const,
  entry: "./src/main.tsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: "http://localhost:3001/",
    clean: true,
  },

  resolve: { extensions: [".tsx", ".ts", ".js"] },

  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env",
              ["@babel/preset-react", { runtime: "automatic" }],
              "@babel/preset-typescript",
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "moduleApp",
      filename: "remoteEntry.js",

      // module-app EXPOSES TodoApp to host
      exposes: {
        "./TodoApp": "./src/components/TodoApp",
      },

      // module-app CONSUMES shared utilities from host
      remotes: {
        hostApp: "hostApp@http://localhost:3000/remoteEntry.js",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
          eager: true,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
          eager: true,
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: "^7.0.0",
          eager: true,
        },
      },
    }),

    new HtmlWebpackPlugin({ template: "./index.html" }),
  ],

  devServer: {
    port: 3001,
    historyApiFallback: true,
    headers: { "Access-Control-Allow-Origin": "*" },
    hot: true,
  },
};