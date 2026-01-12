import { Outlet } from "react-router-dom";
import TopMenu from "../components/TopMenu";
import { Panel, Container } from '@maxhub/max-ui';

export default function MainLayout() {
  return (
    <Panel centeredX centeredY>
      <TopMenu />

      <Container>
        <Outlet />
      </Container>
    </Panel>
  );
}
