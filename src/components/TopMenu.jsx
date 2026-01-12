import { useNavigate } from "react-router-dom";
import { Flex, ToolButton } from '@maxhub/max-ui';
import { NavLink } from "react-router-dom";

export default function TopMenu() {
  const navigate = useNavigate();

  return (
    <Flex gap={12}>
        <NavLink to="/">
        {(
            { isActive }) => (
                <ToolButton disabled={isActive}>
                    Профиль
                </ToolButton>
        )}
        </NavLink>

        <NavLink to="/inspections">
        {(
            { isActive }) => (
                <ToolButton disabled={isActive}>
                    Осмотры
                </ToolButton>
        )}
        </NavLink>

        <NavLink to="/repairs">
        {(
            { isActive }) => (
                <ToolButton disabled={isActive}>
                    Ремонты
                </ToolButton>
        )}
        </NavLink>

        <NavLink to="/documents">
        {(
            { isActive }) => (
                <ToolButton disabled={isActive}>
                    Документы
                </ToolButton>
        )}
        </NavLink>
    </Flex>
  );
}
