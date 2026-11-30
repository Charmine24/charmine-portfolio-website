/* src/imports.js
   This site has no build step, so React and React Router come from CDN
   <script> tags in spa.html and live on `window`. These two lines stand in
   for the import statements you would write in a Vite project:
     import { useState, useEffect } from 'react'
     import { HashRouter, Routes, Route, NavLink, ... } from 'react-router-dom'   */
const { useState, useEffect, useMemo } = React;
const { HashRouter, Routes, Route, Link, NavLink, Outlet, useParams, useNavigate, useNavigationType, useLocation, useSearchParams } = ReactRouterDOM;
