import React, { useState, useEffect, useCallback } from "react";
import "./catering-portal.css";
import RequestList from "./components/request-list";
import RequestCreate from "./components/request-create";
import RequestDetail from "./components/request-detail";

interface ViewState {
  view: string;
  recordId: string | null;
}

function getViewFromUrl(): ViewState {
  const params = new URLSearchParams(window.location.search);
  return {
    view: params.get("view") || "list",
    recordId: params.get("id") || null,
  };
}

export default function CateringPortalApp() {
  const [currentView, setCurrentView] = useState<ViewState>(getViewFromUrl);

  useEffect(() => {
    const onPopState = () => setCurrentView(getViewFromUrl());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateToView = useCallback(
    (
      viewName: string,
      recordId?: string | null,
      opts?: { title?: string }
    ) => {
      const params = new URLSearchParams({ view: viewName });
      if (recordId) params.set("id", recordId);
      const relativePath = `${window.location.pathname}?${params}`;
      const pageTitle =
        opts?.title ||
        `Catering Portal - ${viewName.charAt(0).toUpperCase() + viewName.slice(1)}`;

      if (window.self !== window.top) {
        (window as any).CustomEvent.fireTop(
          "magellanNavigator.permalink.set",
          { relativePath, title: pageTitle }
        );
      }

      window.history.pushState({ viewName, recordId }, "", relativePath);
      document.title = pageTitle;
      setCurrentView({ view: viewName, recordId: recordId || null });
    },
    []
  );

  const { view, recordId } = currentView;

  const goToList = useCallback(
    () => navigateToView("list", null, { title: "Catering Requests" }),
    [navigateToView]
  );

  return (
    <div className="portal-page">
      <header className="portal-header" role="banner">
        <h1 className="portal-title">Office Party Catering Portal</h1>
      </header>
      <main className="portal-content" role="main">
        {view === "list" && (
          <RequestList
            onSelectRequest={(sysId, number) =>
              navigateToView("detail", sysId, {
                title: `Request ${number}`,
              })
            }
            onNewClicked={() =>
              navigateToView("create", null, {
                title: "New Catering Request",
              })
            }
          />
        )}
        {view === "create" && <RequestCreate onBack={goToList} />}
        {view === "detail" && recordId && (
          <RequestDetail requestId={recordId} onBack={goToList} />
        )}
      </main>
    </div>
  );
}
