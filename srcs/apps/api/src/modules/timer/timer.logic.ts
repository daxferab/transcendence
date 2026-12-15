const PLANNED_SECONDS_MIN = 60;
const PLANNED_SECONDS_MAX = 86_400;
const SECONDS_PER_MINUTE = 60;

function validateDate(value: Date, name: string): void
{
  if (!(value instanceof Date) || Number.isNaN(value.getTime()))
  {
    throw new RangeError(`${name} must be a valid date`);
  }
}

function validatePlannedSeconds(plannedSeconds: number): void
{
  if (!Number.isInteger(plannedSeconds) || plannedSeconds < PLANNED_SECONDS_MIN || plannedSeconds > PLANNED_SECONDS_MAX)
  {
    throw new RangeError('plannedSeconds must be between 60 and 86400');
  }
}

export function calculateActualSeconds(startedAt: Date, endedAt: Date, plannedSeconds: number): number
{
  validateDate(startedAt, 'startedAt');
  validateDate(endedAt, 'endedAt');
  validatePlannedSeconds(plannedSeconds);
  //Math es un objeto de ts y floor es para redondear hacia abajo
  const elapsedSeconds = Math.floor((endedAt.getTime() - startedAt.getTime()) / 1000);

  //asegurarse de que el tiempo transcurrido está dentro de los límites
  return Math.min(Math.max(elapsedSeconds, 0), plannedSeconds);
}


//esta función solo comprueba el tiempo, no cambia el estado de la sesión a COMPLETED
export function hasTimerEnded(endsAt: Date, currentTime: Date): boolean
{
  validateDate(endsAt, 'endsAt');
  validateDate(currentTime, 'currentTime');

  return (currentTime.getTime() >= endsAt.getTime());
}


//de momento he puesto: 1 min = 1 xp ---> abierto a modificacion
export function calculateXpEarned(actualSeconds: number): number
{
  if (!Number.isSafeInteger(actualSeconds) || actualSeconds < 0)
  {
    throw new RangeError('actualSeconds must be a non-negative integer');
  }
  return (Math.floor(actualSeconds / SECONDS_PER_MINUTE));
}