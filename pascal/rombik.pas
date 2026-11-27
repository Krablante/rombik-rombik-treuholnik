program Rombik;
uses Bgi;

procedure Romb(x, y: Integer);
begin
  MoveTo(x, y - 35);
  LineTo(x + 32, y); LineTo(x, y + 35);
  LineTo(x - 32, y); LineTo(x, y - 35);
end;

begin
  InitGraph; HeartBorder;
  SetColor(LightMagenta);
  Romb(60, 98);
  SetColor(LightCyan);
  Romb(160, 98);
  SetColor(Yellow);
  MoveTo(260, 63);
  LineTo(295, 133); LineTo(225, 133);
  LineTo(260, 63);
end.
