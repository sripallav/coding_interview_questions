class SecondLargest{
    public static void main(String [] args){
        int [] arr = {84,56,99,11,33,89};

        int largest = Integer.MIN_VALUE;
        int s_largest = Integer.MIN_VALUE;

        for(int i=0;i<arr.length;i++){
            if(arr[i] > largest){
                s_largest = largest;
                largest = arr[i];

            }
            else if(arr[i] > s_largest && arr[i] < largest){
                s_largest = arr[i];
            }
        }

        System.out.print(s_largest);
    }
}