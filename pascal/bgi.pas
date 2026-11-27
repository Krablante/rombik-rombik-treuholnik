unit Bgi;

interface

const
  LightMagenta = '#ff55ff';
  LightCyan = '#55ffff';
  Yellow = '#ffff55';

procedure InitGraph;
procedure SetColor(const Color: String);
procedure MoveTo(X, Y: Integer);
procedure LineTo(X, Y: Integer);

implementation

uses Web;

var
  Screen: TJSCanvasRenderingContext2D;
  PenX, PenY: Integer;

procedure InitGraph;
var
  Canvas: TJSHTMLCanvasElement;
begin
  Canvas := TJSHTMLCanvasElement(Document.GetElementById('bgi'));
  Screen := Canvas.GetContextAs2DContext('2d');
  Screen.ClearRect(0, 0, Canvas.Width, Canvas.Height);
  MoveTo(0, 0);
  SetColor('#ffffff');
end;

procedure SetColor(const Color: String);
begin
  Screen.FillStyle := Color;
end;

procedure MoveTo(X, Y: Integer);
begin
  PenX := X;
  PenY := Y;
end;

procedure LineTo(X, Y: Integer);
var
  DeltaX, DeltaY, StepX, StepY, Error, Doubled: Integer;
begin
  { Bresenham: целые координаты и квадратные пиксели. }
  DeltaX := Abs(X - PenX);
  DeltaY := -Abs(Y - PenY);
  if PenX < X then StepX := 1 else StepX := -1;
  if PenY < Y then StepY := 1 else StepY := -1;
  Error := DeltaX + DeltaY;
  repeat
    Screen.FillRect(PenX, PenY, 2, 2);
    if (PenX = X) and (PenY = Y) then Break;
    Doubled := 2 * Error;
    if Doubled >= DeltaY then
    begin
      Error := Error + DeltaY;
      PenX := PenX + StepX;
    end;
    if Doubled <= DeltaX then
    begin
      Error := Error + DeltaX;
      PenY := PenY + StepY;
    end;
  until False;
end;

end.
