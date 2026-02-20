import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import SocialProof from "./components/SocialProof";
import LimitedTimeOffer from "./components/LimitedTimeOffer";
import ExitIntentPopup from "./components/ExitIntentPopup";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Success from "./pages/Success";
import Dashboard from "./pages/Dashboard";
import Referral from "./pages/Referral";
import Blog from "./pages/Blog";
import FAQ from "./pages/FAQ";
import SuccessStories from "./pages/SuccessStories";
import SMSSettings from "./pages/SMSSettings";
import AffiliateProgram from "./pages/AffiliateProgram";
import SubmitTestimonial from "./pages/SubmitTestimonial";
import CorporateLicensing from "./pages/CorporateLicensing";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/pricing"} component={Pricing} />
      <Route path={"/success"} component={Success} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/referral"} component={Referral} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/success-stories"} component={SuccessStories} />
      <Route path={"/sms-settings"} component={SMSSettings} />
      <Route path={"/affiliate"} component={AffiliateProgram} />
      <Route path={"/submit-testimonial"} component={SubmitTestimonial} />
      <Route path={"/corporate-licensing"} component={CorporateLicensing} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <LimitedTimeOffer />
        <TooltipProvider>
          <Toaster />
          <Router />
          <SocialProof />
          <ExitIntentPopup />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
