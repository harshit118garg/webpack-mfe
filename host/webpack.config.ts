import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { container } from "webpack";

const { ModuleFederationPlugin } = container;

export default {
  mode: "development" as const,
  entry: "./src/main.tsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: "http://localhost:3000/",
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
      name: "hostApp",
      filename: "remoteEntry.js",

      // Host CONSUMES module-app's TodoApp
      remotes: {
        moduleApp: "moduleApp@http://localhost:3001/remoteEntry.js",
      },

      // Host EXPOSES shared utilities for module-app to consume
      exposes: {
        "./Button":          "./src/shared/components/Button",
        "./useLocalStorage": "./src/shared/hooks/useLocalStorage",
        "./formatDate":      "./src/shared/utils/formatDate",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.0.0",
          eager: false,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.0.0",
          eager: false,
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.0.0",
          eager: false,
        },
      },
    }),

    new HtmlWebpackPlugin({ template: "./index.html" }),
  ],

  devServer: {
    port: 3000,
    historyApiFallback: true,   // required for react-router client-side routing
    headers: { "Access-Control-Allow-Origin": "*" },
    hot: true,
  },
};